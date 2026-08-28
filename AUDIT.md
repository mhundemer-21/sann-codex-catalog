# Sann Codex Catalog — Audit

Read-only audit of the `sann-codex-catalog` repo covering the Vite/React/TS frontend, Supabase Edge Functions, migrations, and build/tooling. Findings are grouped by severity and each entry cites `file_path:line_number`.

---

## Executive summary

- **3 Critical** — a download-link authorization bypass, a placeholder Stripe price ID that will break bundle checkout, and the default Lovable meta tags shipping in the static HTML.
- **11 High** — one unreachable frontend flow that breaks the download page, one refund query that can mark unrelated orders refunded, a webhook idempotency race, wide-open CORS, no rate limiting on email endpoints, TypeScript strict mode off, two committed lockfiles, near-zero test coverage, dead config, null prices, and a missing `.env.example`.
- **17 Medium** — RLS policies missing, silent error swallowing, storage path traversal not asserted, missing `List-Unsubscribe` headers, no session-ID validation, generated sitemap committed, dead pages and inconsistent 404s, no scroll-to-top on route change, indefinite polling on the success page, `CheckoutButton` doesn't gate on `status`, and more.
- **13 Low** — `.env` not explicitly gitignored, hardcoded prod URL in `robots.txt`, verbose error logging, breadcrumb JSON-LD inconsistency, truncated meta descriptions, etc.

Not blocking any single item, but overall themes: (1) service-role edge functions with no defense-in-depth (no RLS policies, no rate limits, `*` CORS, no auth); (2) placeholders (prices, Stripe IDs, meta tags) that must be resolved before launch; (3) developer-quality gaps (strict off, unused-vars off, one test, two lockfiles).

---

## Critical

### C1 — `reissue-download-link` accepts any email with no proof-of-ownership
- **File**: `supabase/functions/reissue-download-link/index.ts:16`
- **Problem**: The function looks up the most recent paid order by `customer_email` alone and emails download links to that address. There is no auth token, no email-verification round-trip, no rate limit.
- **Impact**: Anyone who guesses or knows a customer's email can trigger download-link emails for that customer's most recent paid order. Combined with the wildcard CORS (see H4) this is trivially exploitable from any origin.
- **Recommendation**: Require a short-lived, single-use verification token emailed on request (`request → email link → click → issue`), or require a signed session cookie / JWT.

### C2 — Bundle row is seeded with a placeholder Stripe price ID
- **File**: `supabase/migrations/0001_init.sql:112`
- **Problem**: The bundle insert sets `stripe_price_id = 'PLACEHOLDER_SET_BEFORE_LAUNCH'`. `create-checkout-session/index.ts:19` guards with `!data.stripe_price_id`, but that placeholder is truthy, so it passes the check and Stripe is called with an invalid price.
- **Impact**: Bundle checkout returns a 500 at Stripe with an opaque error the buyer never understands.
- **Recommendation**: Seed as `null` (matching the title rows) so the existing check catches it, and/or add a positive validator that rejects any `stripe_price_id` starting with `PLACEHOLDER`.

### C3 — Static `index.html` ships the Lovable template meta tags
- **File**: `index.html:6-19`
- **Problem**: `<title>Lovable App</title>`, `<meta name="description" content="Lovable Generated Project" />`, `<meta name="author" content="Lovable" />`, and OG/Twitter images at `https://lovable.dev/opengraph-image-p98pqg.png`. Two `<!-- TODO: -->` comments still present. `SeoHead` overwrites these client-side, but crawlers and link unfurlers (Slack, iMessage, LinkedIn) frequently only see the pre-hydration HTML.
- **Impact**: Search results, social cards, and browser tabs all show "Lovable App" on cold hits.
- **Recommendation**: Replace with production defaults (title, description, OG title/description/image, canonical, brand favicon) and delete the TODOs.

---

## High

### H1 — `useDownload` has unreachable code after `window.location.assign`
- **File**: `src/hooks/useDownload.ts:14`
- **Problem**: `window.location.assign(parsed.data.url)` begins navigating away, then `return parsed.data` on line 15 is effectively unreachable — the page unloads before React Query settles the mutation. `DownloadPage.tsx` renders based on `download.isPending` / `download.isSuccess`, so the UI briefly shows a spinner that vanishes with no feedback if the download starts, and error states race the redirect.
- **Impact**: Users see a spinner that flickers and disappears; no clear success/error signal on the download page.
- **Recommendation**: Either open the signed URL via a hidden `<a target="_blank">` click, or set explicit "downloading now" state and defer the assign until after the mutation resolves. Show a persistent "If the download did not start, click here" fallback link.

### H2 — Refund handler can update unrelated orders
- **File**: `supabase/functions/stripe-webhook/index.ts:54`
- **Problem**: `charge.payment_intent` is coerced to `""` when not a string, then `update({status:"refunded"}).eq("stripe_payment_intent_id", "")` runs. Any orders whose `stripe_payment_intent_id` is `""` (a checkout that was inserted before the webhook fired the paid update) match. `orders.stripe_payment_intent_id` is nullable, not NOT NULL, so `""` is a possible value in edge cases.
- **Impact**: A single malformed refund event could mark unrelated pending orders as refunded.
- **Recommendation**: Throw or return 400 when `typeof charge.payment_intent !== "string"`; never fall back to `""`.

### H3 — Webhook idempotency races with partial failure
- **File**: `supabase/functions/stripe-webhook/index.ts:18`
- **Problem**: The `webhook_events` row is `insert`ed before any business logic runs. On retries, the unique-violation short-circuit at line 19 returns `{ok:true}`. If the first attempt threw after the insert but before `processed_at` is set at line 56 (e.g., Resend outage, DB blip mid-order-item insert), Stripe's retry finds the event row and silently skips, leaving the order in `pending`.
- **Impact**: Silent order-fulfillment failures on transient errors.
- **Recommendation**: Move the insert to the end, guard by `processed_at IS NULL` (`INSERT … ON CONFLICT (stripe_event_id) DO UPDATE SET … WHERE processed_at IS NULL RETURNING id`), or use a `SELECT FOR UPDATE` / dedicated `processing_started_at` column with a timeout.

### H4 — Wildcard CORS on every edge function
- **File**: `supabase/functions/_shared/cors.ts:2`
- **Problem**: `Access-Control-Allow-Origin: *` combined with zero authentication on POST endpoints means any site can drive `create-checkout-session` (Stripe API quota abuse), `notify-signup` (email spam), and `reissue-download-link` (see C1).
- **Recommendation**: Lock origin to `SITE_URL` (or a small allowlist per environment). Consider adding a shared secret header or CAPTCHA on public POSTs.

### H5 — No rate limiting on email-sending endpoints
- **Files**: `supabase/functions/reissue-download-link/index.ts`, `supabase/functions/notify-signup/index.ts`
- **Problem**: Both endpoints fan out to Resend with no per-email, per-IP, or per-slug throttle.
- **Impact**: Email flooding / Resend quota exhaustion / spam-report reputation hit.
- **Recommendation**: Add a Postgres-backed leaky-bucket keyed by `(email, ip)` — e.g., max 3 requests per 15 min, 10 per day.

### H6 — TypeScript strict mode disabled
- **File**: `tsconfig.app.json:19-23`
- **Problem**: `strict:false`, `noImplicitAny:false`, `noUnusedLocals:false`, `noUnusedParameters:false`, `noFallthroughCasesInSwitch:false`. Hides implicit `any`, missing null checks, and dead code.
- **Recommendation**: Turn `strict: true` on, fix the resulting errors, and keep it on. Do a follow-up sweep after each error class is fixed.

### H7 — Two committed lockfiles (`bun.lockb` + `package-lock.json`)
- **Files**: `bun.lockb`, `package-lock.json`
- **Problem**: The README (`npm i`) implies npm, but `bun.lockb` is also tracked. Dependency versions can silently diverge between environments depending on which tool a developer or CI uses.
- **Recommendation**: Pick one, delete the other, add an `engines` field or `.tool-versions`, and document it in the README.

### H8 — Test coverage is a single `expect(true).toBe(true)` example
- **File**: `src/test/example.test.ts`
- **Problem**: No coverage for critical paths: HMAC token sign/verify round-trip (`_shared/catalog.ts`), webhook idempotency, checkout session creation validation, order-item generation for title/bundle SKUs, `useOrderBySession` state machine, `useDownload` behavior.
- **Recommendation**: Prioritize tests for the download token utilities, the checkout-session validation branch (coming-soon / missing price), and the webhook handler with a fixtures-based approach.

### H9 — `stripePriceIdEnvKey` in `src/config/site.ts` is dead configuration
- **File**: `src/config/site.ts:15,89,137,180,222,264,306`
- **Problem**: Every title carries a string like `"VITE_STRIPE_PRICE_ID_STOP_GETTING_BURNED"`. Nothing in the frontend or edge functions reads it. The actual Stripe price ID is stored in `titles.stripe_price_id` in Postgres.
- **Impact**: Misleads a future contributor into thinking Vite env vars are the source of truth; changes to these strings do nothing.
- **Recommendation**: Either wire them through (`import.meta.env[title.stripePriceIdEnvKey]` at checkout, with a build-time check that every referenced key resolves) or delete the field.

### H10 — All `priceUsd` are null; user-visible copy reads "Price set before launch"
- **File**: `src/config/site.ts:88,136,179,221,263,305` (and bundle equivalent)
- **Problem**: `formatPrice` in `src/lib/catalog.ts:31` returns the literal string `"Price set before launch"` for `null`. Every title and the bundle currently render that on cards, hero, and offer sections.
- **Recommendation**: Add a launch-gate that fails the build when any active (not coming-soon) title's `priceUsd` is null, or block the deploy at CI.

### H11 — No `.env.example`
- **Problem**: The README enumerates ~15 env vars across frontend + edge functions, but there is no file to copy on first clone.
- **Recommendation**: Ship `.env.example` (frontend) and `supabase/functions/.env.example` (with clear "SET BEFORE DEPLOY" placeholders), and add both to `.gitignore` alongside `.env`.

---

## Medium

### M1 — No RLS policies on sensitive tables (defense-in-depth gap)
- **File**: `supabase/migrations/0001_init.sql:42, 53, 67, 78, 88`
- **Problem**: RLS is `enable`d on `orders`, `order_items`, `downloads`, `notify_signups`, `webhook_events`, but no policies are ever created. Edge functions use the service-role key so they bypass RLS entirely — meaning if the anon key ever accidentally touched these tables (a copy-paste, a future refactor), nothing would block it.
- **Recommendation**: Add explicit `create policy "deny_anon_all" … using (false) with check (false)` per table, or explicit narrow policies (`select` scoped by `auth.jwt()->>'email'`).

### M2 — Public POST endpoints swallow all errors and return `{ok:true}`
- **Files**: `supabase/functions/reissue-download-link/index.ts:27`, `supabase/functions/notify-signup/index.ts:20`
- **Problem**: Every catch returns `jsonResponse({ ok: true })`. Users cannot tell when the email failed (Resend down, DB error, invalid slug).
- **Recommendation**: Log with a request ID, return `500` on real failures, and keep `{ok:true}` only for the "silent success" case (validation error) where you specifically want to avoid enumeration.

### M3 — Storage path traversal not asserted
- **File**: `supabase/functions/issue-download-url/index.ts:18`
- **Problem**: `path = item.storage_key.replace(/^fulfillment\//, "")` is fed directly to `storage.from("fulfillment").createSignedUrl(path, 300)`. `storage_key` is currently server-controlled (webhook copies it from the `titles` table), so today this is safe, but there is no assertion that `path` doesn't contain `..` or `//` — a bad migration/seed could break the invariant.
- **Recommendation**: Add `if (path.includes("..") || path.startsWith("/")) throw new Error("invalid storage_key")` immediately after the replace.

### M4 — Resend emails have no `List-Unsubscribe` headers
- **File**: `supabase/functions/_shared/email.ts:10`
- **Problem**: The POST body includes only `from/to/subject/html`. No `List-Unsubscribe` / `List-Unsubscribe-Post: List-Unsubscribe=One-Click` — a Gmail/Yahoo bulk-sender requirement as of 2024 and a deliverability signal for all providers. Also a CAN-SPAM concern for the notify-signup email (transactional receipt emails are usually exempt).
- **Recommendation**: Add `headers: { "List-Unsubscribe": "<mailto:unsubscribe@sanncodex.com>, <https://sanncodex.com/unsubscribe?u={token}>", "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" }` in the Resend request; wire a minimal `/unsubscribe` route.

### M5 — Stripe session ID format not validated
- **File**: `supabase/functions/get-order-by-session/index.ts:6`
- **Problem**: `z.string().min(1)` — any non-empty string. Enables unnecessary DB round-trips and slightly widens the enumeration surface.
- **Recommendation**: `z.string().regex(/^cs_(test|live)_[A-Za-z0-9]+$/)`.

### M6 — Generated `public/sitemap.xml` is tracked in git
- **Files**: `package.json:8`, `public/sitemap.xml`
- **Problem**: `build` runs `tsx scripts/build-sitemap.ts && vite build`, which regenerates `public/sitemap.xml`. Because the file is committed, it drifts against `src/config/site.ts` until someone runs `npm run build` and commits. If two branches touch different site config, they'll conflict here.
- **Recommendation**: Add `public/sitemap.xml` to `.gitignore` and generate at CI/deploy, or move it to `dist/sitemap.xml` and ensure the deploy artifact contains it.

### M7 — `@typescript-eslint/no-unused-vars` disabled
- **File**: `eslint.config.js:23`
- **Recommendation**: Re-enable with `"warn"` (or `"error"` with `argsIgnorePattern: "^_"`).

### M8 — `DOWNLOAD_TOKEN_SECRET` guidance is a single sentence
- **File**: `README.md` §3
- **Problem**: This secret HMAC-signs every download URL. If it leaks, an attacker can forge tokens for any known `order_item_id`. The README says only "Use a long random value".
- **Recommendation**: Specify ≥ 32 bytes of CSPRNG output (`openssl rand -base64 32`), document a rotation procedure (both-secrets-accepted window), and note that rotation invalidates outstanding email links.

### M9 — `TitlePage` JSON-LD emits `price: 0` for null-priced titles
- **File**: `src/pages/TitlePage.tsx:21`
- **Problem**: `price: title.priceUsd ?? 0`. Google Shopping and rich results will index every pre-launch title as a $0.00 product.
- **Recommendation**: Omit the `offers` block entirely when `priceUsd` is null, or set `"availability": "https://schema.org/PreOrder"` and remove `price`.

### M10 — Hardcoded Stripe API version
- **Files**: `supabase/functions/create-checkout-session/index.ts:15`, `supabase/functions/stripe-webhook/index.ts:12`
- **Problem**: `"2024-06-20"` inline in two places. When you upgrade, you must remember both.
- **Recommendation**: Extract to a `_shared/stripe.ts` factory that reads `STRIPE_API_VERSION` from env with a compiled-in default.

### M11 — Duplicate / dead page files
- **Files**: `src/pages/Index.tsx`, `src/pages/NotFound.tsx`
- **Problem**: `Index.tsx` re-exports `HomePage`; `NotFound.tsx` re-exports `NotFoundPage`. `src/App.tsx` imports the canonical names directly, so both files are dead code that will confuse tooling and readers.
- **Recommendation**: Delete both.

### M12 — `SeriesPage` returns a CTA section instead of `NotFoundPage` for missing slugs
- **File**: `src/pages/SeriesPage.tsx:12`
- **Problem**: `if (!series) return <FinalCtaSection buttonLabel="Return home" to="/" />;` — inconsistent with `TitlePage.tsx:24` and `BundlePage.tsx` which return `<NotFoundPage />`. The user sees a naked CTA card with no explanation, no 404-appropriate copy.
- **Recommendation**: `return <NotFoundPage />;`. If a nicer copy is desired, extend `NotFoundPage` to accept context props.

### M13 — No scroll-to-top on route change
- **File**: `src/App.tsx` (no `useEffect(() => window.scrollTo(0, 0), [pathname])` anywhere)
- **Problem**: React Router keeps the scroll position after navigation; a user scrolled halfway down `/` who clicks a title card lands mid-page on the title.
- **Recommendation**: Add a `<ScrollToTop />` component that runs `window.scrollTo({top:0})` on `useLocation().pathname` change, mounted inside `<BrowserRouter>`.

### M14 — `useOrderBySession` polls every 2s indefinitely
- **File**: `src/hooks/useOrderBySession.ts:16`
- **Problem**: `refetchInterval: (query) => (query.state.data && "pending" in query.state.data ? 2000 : false)`. No cap, no backoff. If the webhook silently fails, `CheckoutSuccessPage` polls forever, draining battery on mobile and generating recurring edge-function invocations.
- **Recommendation**: Track attempts, back off exponentially (2s → 4s → 8s, cap 15s), stop after ~90s, and render a "contact support with your session ID" CTA on timeout.

### M15 — `CheckoutButton` does not gate on title status
- **File**: `src/components/forms/CheckoutButton.tsx:11`
- **Problem**: Only `checkout.isPending` disables the button. Frontend renders `NotifyMeForm` for coming-soon titles via `TitleHero` / `OfferSection`, but a call to `CheckoutButton` with a coming-soon SKU is still functional at the component level. The backend `create-checkout-session/index.ts:19` does catch `status === "coming_soon"`, so this is defense-in-depth, but the component signature should reflect it.
- **Recommendation**: Accept `disabledReason` prop and short-circuit when it's set; add a runtime assertion in dev mode.

### M16 — `getBundleTitles` silently drops missing slugs
- **File**: `src/lib/catalog.ts:28`
- **Problem**: `.map(getTitleBySlug).filter(...)` drops any slug that isn't in the catalog. A typo in `includedTitleSlugs` renders a smaller bundle with no warning.
- **Recommendation**: Fail-fast: throw at module load if any bundle references a slug that doesn't resolve. Add a lightweight consistency test that runs in `npm test`.

### M17 — Frontend never validates Stripe env vars at build/runtime
- **Problem**: The README lists 6 `VITE_STRIPE_PRICE_ID_*` env vars, but nothing in the frontend reads them (see H9). Even if they were used, there is no build-time validation that they resolve — a missing env var only surfaces at checkout time as a Stripe 500.
- **Recommendation**: Add a `zod` schema for `import.meta.env` that runs at module load; fail the build in `scripts/` on missing vars.

---

## Low

### L1 — `.env` is not explicitly gitignored
- **File**: `.gitignore:13`
- **Problem**: `*.local` catches `.env.local` but not `.env`. If a developer creates a plain `.env` with real credentials, git will happily track it.
- **Recommendation**: Add `.env` and `.env.*.local` on their own lines.

### L2 — `robots.txt` hardcodes the production sitemap URL
- **File**: `public/robots.txt:4`
- **Problem**: Staging deploys will advertise `https://sanncodex.com/sitemap.xml`, sending crawlers to prod instead of the staging copy (or worse, telling Googlebot the staging URL is prod).
- **Recommendation**: Either omit the `Sitemap:` line and expose the sitemap via `<link rel="sitemap">` server-side, or template it at build time via env.

### L3 — Edge functions log full error objects
- **Files**: every `supabase/functions/*/index.ts` `catch` block
- **Problem**: `console.error("… failed", error)` logs stack traces and potentially the raw request body if the error carries it. Supabase logs are only visible to project admins, but rotate widely.
- **Recommendation**: Log `error instanceof Error ? error.message : String(error)` plus a short context object; avoid dumping the whole error.

### L4 — Download token payload omits order/refund state
- **File**: `supabase/functions/_shared/catalog.ts:1`
- **Problem**: `DownloadTokenPayload` is `{orderItemId, expiresAt}`. `issue-download-url/index.ts:16` never re-checks that the parent order is still `paid` before signing a storage URL — a refunded order's tokens remain valid until the 24h TTL.
- **Recommendation**: Join to `orders.status` in the `order_items` fetch and 410 if refunded.

### L5 — README pre-launch checklist is incomplete
- **File**: `README.md` pre-launch section
- **Missing entries**: prices set (H10), Stripe IDs synced DB↔env (H9), reissue rate limiting (H5), asset existence on `covers/*`, sitemap regeneration on catalog change, RLS policies configured (M1), `DOWNLOAD_TOKEN_SECRET` rotated from any preview values (M8).

### L6 — Brand/cover assets aren't validated to exist
- **Problem**: `src/config/site.ts` and `src/config/seo.ts` reference `covers/*` and `brand/*` paths. Nothing asserts those files ship in `public/`. A rename or missed upload results in broken `<img>` and broken OG image on launch.
- **Recommendation**: `scripts/build-sitemap.ts` (or a sibling script) can walk the config and `fs.access` each referenced asset; fail the build on miss.

### L7 — Truncated meta descriptions
- **File**: `src/pages/PrivacyPage.tsx:6`, `src/pages/TermsPage.tsx:6`
- **Problem**: Privacy description ends `"…Payment card data is "` (mid-sentence); Terms ends `"…Sann Co"` (literally chopped mid-word). The visible page body is fine, but the `<meta name="description">` is cut off.
- **Recommendation**: Rewrite each to a self-contained 140–155 character sentence.

### L8 — Hardcoded "Stop Getting Burned" link in `RefundPage`
- **File**: `src/pages/RefundPage.tsx:38`
- **Recommendation**: Import the slug from `siteConfig` (or from a `SGB_TITLE` constant) so a rename doesn't break the link silently.

### L9 — Email max-length is 255
- **Files**: `src/components/forms/NotifyMeForm.tsx:10`, `src/components/forms/ReissueDownloadForm.tsx:9`
- **Problem**: RFC 5321 allows 320 chars total. 255 is defensible for schema reasons but not the true limit.
- **Recommendation**: Bump to 320, or leave a comment linking to the DB column length that motivates 255.

### L10 — Inconsistent breadcrumb JSON-LD across pages
- **Problem**: `SeriesPage`, `BundlePage`, `TitlePage` emit `BreadcrumbList` schema; other pages don't. Google will fill in ad-hoc breadcrumbs for the missing ones, which sometimes look worse than the site would render.
- **Recommendation**: Emit a two-item breadcrumb (Home → current) on every page via `SeoHead` defaults.

### L11 — Header "Catalog" link uses `to="/#catalog"` and skips scroll cross-page
- **File**: `src/components/layout/Header.tsx:6`
- **Problem**: React Router doesn't fire the browser's hash-scroll behavior when the pathname changes. From `/about` clicking "Catalog" navigates to `/` but stays at scroll 0.
- **Recommendation**: Handle the hash in the router-level scroll-to-top effect (M13): when `location.hash` is set, `document.getElementById(hash.slice(1))?.scrollIntoView()`.

### L12 — `CheckoutSuccessPage.isPaidOrder` type guard is too lenient
- **File**: `src/pages/CheckoutSuccessPage.tsx:10`
- **Problem**: Only asserts `Array.isArray(items)`, not the shape of each item. A malformed item passes the guard and crashes during render (`item.titleSlug`, `item.downloadToken`).
- **Recommendation**: Reuse the Zod schema from `useOrderBySession` to validate the whole shape.

### L13 — GA4 / Meta Pixel env-var absence is silent
- **File**: `src/components/analytics/AnalyticsLoader.tsx:6-7`
- **Problem**: If `VITE_GA4_MEASUREMENT_ID` / `VITE_META_PIXEL_ID` are unset, the loader no-ops. Easy to deploy without analytics on accident.
- **Recommendation**: `console.warn` in dev mode; add to the pre-launch checklist.

---

## Positive findings

- HMAC token verification (`_shared/catalog.ts:23`) correctly uses `crypto.subtle.verify` (constant-time) and revalidates the `expiresAt` claim after signature check.
- Webhook signature verification uses `stripe.webhooks.constructEventAsync` with the shared secret — no manual header parsing.
- Cookie consent is genuinely gated: `AnalyticsLoader.tsx:22-23` early-returns before either polyfill or script load — consent is honored.
- Email HTML is escaped via `escapeHtml` in `_shared/email.ts:5`, avoiding injection from title names.
- Form components correctly wire `react-hook-form` + `zod`, `htmlFor`/`id` pairs, `aria-invalid`, and focus rings.
- `ErrorBoundary` is mounted (`src/App.tsx`) around the routed content.
- Alt text is present on catalog card images.
- Zero committed secrets found in git-tracked files.

---

## Pre-launch checklist (derived from the findings above)

- [ ] C1 — Replace `reissue-download-link` with a verified-email flow (or Postgres-backed one-time token).
- [ ] C2 — Change bundle `stripe_price_id` in the migration seed to `null` and set the real ID via a follow-up migration or seed script.
- [ ] C3 — Replace `index.html` meta tags with production values and delete the Lovable TODOs.
- [ ] H1 — Fix the `useDownload` navigation-vs-mutation race.
- [ ] H2 — Reject non-string `payment_intent` in the refund branch.
- [ ] H4 — Restrict CORS to `SITE_URL`.
- [ ] H5 — Rate-limit `reissue-download-link` and `notify-signup`.
- [ ] H7 — Choose bun or npm and delete the other lockfile.
- [ ] H10 — Set real `priceUsd` values in `src/config/site.ts` and matching `stripe_price_id` in Postgres.
- [ ] H11 — Ship `.env.example` files.
- [ ] M1 — Add explicit RLS deny policies.
- [ ] M4 — Add `List-Unsubscribe` headers.
- [ ] M11 — Delete `src/pages/Index.tsx` and `src/pages/NotFound.tsx`.
- [ ] M12 — Make `SeriesPage` render `NotFoundPage` on miss.
- [ ] L2 — Template `robots.txt` per environment.
- [ ] L6 — Add asset-existence check to the build.
- [ ] L7 — Rewrite Privacy/Terms meta descriptions.

---

## Improvement / risk backlog (post-launch)

- Add a full test suite for `_shared/catalog.ts` (HMAC round-trip, TTL enforcement), `stripe-webhook` (idempotency, refund matching), and `useOrderBySession` (state transitions).
- Enable TypeScript strict + re-enable `@typescript-eslint/no-unused-vars`; fix fallout.
- Wire a real observability hook for edge-function errors (Sentry-compatible via `console.error` + log drain, or a proper Sentry SDK).
- Add a lightweight CI (GitHub Actions) that runs `npm run lint`, `npm test`, and `npm run build` on every PR.
- Consider replacing the `useOrderBySession` polling with a Supabase realtime subscription on `orders.status`.
- Verify `SeoHead` JSON-LD cleanup (`data-sann-jsonld` selector at `src/components/seo/SeoHead.tsx:36` matches the dataset attribute at line 40 — kebab-case serialization works today but is worth pinning with a test).
- Consider moving the `webhook_events.payload jsonb not null` to a partitioned or TTL'd table if event volume grows — the raw event payload is stored forever today.
- Consider a per-title storage bucket instead of the shared `fulfillment` bucket, so a bug in `issue-download-url` can't cross-contaminate.
