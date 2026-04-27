# Sann Codex Marketplace

Production-grade digital publisher marketplace for Sann Codex, a digital imprint selling operator playbooks for residential service businesses.

## 1. Tech stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- React Router v6
- React Hook Form
- Zod
- TanStack Query
- Sonner
- Supabase Postgres, Storage, RLS, Edge Functions
- Stripe Checkout and Stripe Webhooks
- Resend app emails

## 2. Local dev

```bash
npm i
npm run dev
```

Build:

```bash
npm run build
```

The build command generates `public/sitemap.xml` from `src/config/site.ts` before Vite builds the app.

## 3. Env vars list

Frontend:

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_GA4_MEASUREMENT_ID=
VITE_META_PIXEL_ID=
VITE_STRIPE_PRICE_ID_STOP_GETTING_BURNED=
VITE_STRIPE_PRICE_ID_WL_CLEANING=
VITE_STRIPE_PRICE_ID_WL_DRAINS=
VITE_STRIPE_PRICE_ID_WL_HANDYMAN=
VITE_STRIPE_PRICE_ID_WL_LANDSCAPING=
VITE_STRIPE_PRICE_ID_WL_BUNDLE=
```

Supabase Edge Functions:

```bash
SUPABASE_URL=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
RESEND_API_KEY=
RESEND_FROM_EMAIL="Sann Codex <orders@sanncodex.com>"
SITE_URL=https://sanncodex.com
DOWNLOAD_TOKEN_SECRET=
DOWNLOAD_URL_TTL_SECONDS=86400
```

Use a long random value for `DOWNLOAD_TOKEN_SECRET`.

## 4. Supabase setup

This project does not use Supabase Auth accounts for buyers. Client-side calls use the anon key. Protected data access goes through Edge Functions with the service role key.

### Run migration

Run the migration via Supabase CLI or the Supabase dashboard SQL editor:

```bash
supabase db push
```

Migration file:

```text
supabase/migrations/0001_init.sql
```

Every table has RLS enabled. Only `titles` and `bundles` allow anon read. Orders, order items, downloads, notify signups, and webhook events have no anon policies.

### Create private bucket

Create a private Supabase Storage bucket named:

```text
fulfillment
```

Do not add anon read policies to the bucket.

### Upload bundle ZIPs

Upload these files after deployment:

```text
fulfillment/stop-getting-burned/Stop_Getting_Burned_Bundle.zip
fulfillment/wrench-ledger-cleaning/Wrench_Ledger_Cleaning_Bundle.zip
fulfillment/wrench-ledger-drains/Wrench_Ledger_Drains_Bundle.zip
fulfillment/wrench-ledger-handyman/Wrench_Ledger_Handyman_Bundle.zip
fulfillment/wrench-ledger-landscaping/Wrench_Ledger_Landscaping_Bundle.zip
```

### Deploy Edge Functions

Deploy via Supabase CLI:

```bash
supabase functions deploy create-checkout-session
supabase functions deploy stripe-webhook
supabase functions deploy get-order-by-session
supabase functions deploy issue-download-url
supabase functions deploy reissue-download-link
supabase functions deploy notify-signup
```

Set function secrets:

```bash
supabase secrets set SUPABASE_URL="..."
supabase secrets set SUPABASE_SERVICE_ROLE_KEY="..."
supabase secrets set STRIPE_SECRET_KEY="..."
supabase secrets set STRIPE_WEBHOOK_SECRET="..."
supabase secrets set RESEND_API_KEY="..."
supabase secrets set RESEND_FROM_EMAIL="Sann Codex <orders@sanncodex.com>"
supabase secrets set SITE_URL="https://sanncodex.com"
supabase secrets set DOWNLOAD_TOKEN_SECRET="..."
supabase secrets set DOWNLOAD_URL_TTL_SECONDS="86400"
```

## 5. Stripe setup

Create Stripe Products and Prices for each available SKU:

- Stop Getting Burned
- Wrench & Ledger Cleaning
- Wrench & Ledger Drains
- Wrench & Ledger Handyman
- Wrench & Ledger Landscaping
- Wrench & Ledger 4-Volume Bundle

The bundle must be one Stripe Checkout line item. Do not create four bundle line items.

Copy each Stripe Price ID to frontend env vars and update the DB rows:

```sql
update public.titles set stripe_price_id = 'price_xxx', price_usd = 0 where slug = 'stop-getting-burned';
update public.titles set stripe_price_id = 'price_xxx', price_usd = 0 where slug = 'wrench-ledger-cleaning';
update public.titles set stripe_price_id = 'price_xxx', price_usd = 0 where slug = 'wrench-ledger-drains';
update public.titles set stripe_price_id = 'price_xxx', price_usd = 0 where slug = 'wrench-ledger-handyman';
update public.titles set stripe_price_id = 'price_xxx', price_usd = 0 where slug = 'wrench-ledger-landscaping';
update public.bundles set stripe_price_id = 'price_xxx', price_usd = 0 where slug = 'wrench-and-ledger-bundle';
```

Replace `0` with launch prices.

Configure the Stripe webhook endpoint:

```text
https://<project-ref>.supabase.co/functions/v1/stripe-webhook
```

Listen for:

- `checkout.session.completed`
- `charge.refunded`

Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.

## 6. Resend setup

- Create a Resend API key.
- Verify the sending domain or sender address.
- Set `RESEND_API_KEY` and `RESEND_FROM_EMAIL` as function secrets.
- `RESEND_FROM_EMAIL` should look like `Sann Codex <orders@sanncodex.com>`.

Emails sent in V1:

- Receipt and download link email after Stripe webhook fulfillment.
- Re-issued download link email from `/download`.
- Notify-me confirmation email for coming-soon titles.

No lead magnet emails. No post-purchase sequence.

## 7. Brand assets manual upload checklist

Upload these manually. They are not included as final production assets in this build.

```text
public/brand/sann_codex_lockup.svg
public/brand/sann_codex_lockup.png
public/brand/sann_codex_wordmark.svg
public/brand/sann_codex_wordmark.png
public/brand/sann_codex_monogram.svg
public/brand/sann_codex_monogram.png
public/brand/sann_codex_favicon.svg
public/brand/sann_codex_favicon.png
public/covers/stop-getting-burned.png
public/covers/stop-getting-burned-square.png
public/covers/wrench-ledger-cleaning.png
public/covers/wrench-ledger-cleaning-square.png
public/covers/wrench-ledger-drains.png
public/covers/wrench-ledger-drains-square.png
public/covers/wrench-ledger-handyman.png
public/covers/wrench-ledger-handyman-square.png
public/covers/wrench-ledger-landscaping.png
public/covers/wrench-ledger-landscaping-square.png
public/covers/wrench-ledger-fire-life-safety.png
public/covers/wrench-ledger-fire-life-safety-square.png
public/og-image.png
```

`public/og-image.png` should be 1200x630.

## 8. Pre-launch checklist

- [ ] All `priceUsd` values in `siteConfig` set to real numbers
- [ ] All Stripe price IDs set in env and DB seed
- [ ] Bundle Stripe price ID set in env and bundles row
- [ ] All ZIP files uploaded to private `fulfillment` bucket
- [ ] Test purchase end-to-end on Stripe test mode for one title
- [ ] Test purchase end-to-end on Stripe test mode for the bundle
- [ ] Verify bundle creates 4 `order_items` rows
- [ ] Verify receipt email contains 4 download links for bundle purchase
- [ ] Verify download token decodes and signed URL resolves
- [ ] Verify `/download` with no token re-issues links without enumerating emails
- [ ] Verify notify-me writes a row and sends confirmation email
- [ ] Verify Volume 5 Fire Life Safety renders coming-soon UI and notify form
- [ ] Verify coming-soon titles cannot be checked out
- [ ] Verify `robots.txt` and `sitemap.xml` are correct for production domain
