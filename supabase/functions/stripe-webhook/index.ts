import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import Stripe from "https://esm.sh/stripe@16.12.0?target=deno";
import { corsHeaders, jsonResponse, requireEnv } from "../_shared/cors.ts";
import { createDownloadToken } from "../_shared/catalog.ts";
import { sendReceiptEmail } from "../_shared/email.ts";

type OrderItemRow = { id: string; title_slug: string; storage_key: string; titles: { title: string } | null };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const stripe = new Stripe(requireEnv("STRIPE_SECRET_KEY"), { apiVersion: "2024-06-20" });
    const signature = req.headers.get("stripe-signature");
    if (!signature) return jsonResponse({ error: "Missing Stripe signature." }, 400);
    const rawBody = await req.text();
    const event = await stripe.webhooks.constructEventAsync(rawBody, signature, requireEnv("STRIPE_WEBHOOK_SECRET"));
    const supabase = createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"));
    const { error: eventInsertError } = await supabase.from("webhook_events").insert({ stripe_event_id: event.id, event_type: event.type, payload: event as unknown as Record<string, unknown> });
    if (eventInsertError && eventInsertError.code === "23505") return jsonResponse({ ok: true });
    if (eventInsertError) throw eventInsertError;

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const customerEmail = session.customer_details?.email ?? session.customer_email;
      if (!customerEmail) throw new Error("Checkout session missing customer email");
      const { data: order, error: orderError } = await supabase.from("orders").update({ status: "paid", customer_email: customerEmail, paid_at: new Date().toISOString(), amount_total_cents: session.amount_total ?? 0, currency: session.currency ?? "usd", stripe_payment_intent_id: typeof session.payment_intent === "string" ? session.payment_intent : null }).eq("stripe_session_id", session.id).select("id").single();
      if (orderError) throw orderError;
      const skuType = session.metadata?.sku_type;
      const skuSlug = session.metadata?.sku_slug;
      if (skuType === "title" && skuSlug) {
        const { data: title, error: titleError } = await supabase.from("titles").select("slug,storage_key,status").eq("slug", skuSlug).single();
        if (titleError) throw titleError;
        if (title.status === "available" && title.storage_key) await supabase.from("order_items").insert({ order_id: order.id, title_slug: title.slug, source: "title", storage_key: title.storage_key });
      }
      if (skuType === "bundle" && skuSlug) {
        const { data: bundle, error: bundleError } = await supabase.from("bundles").select("included_title_slugs").eq("slug", skuSlug).single();
        if (bundleError) throw bundleError;
        const { data: titles, error: titlesError } = await supabase.from("titles").select("slug,storage_key,status").in("slug", bundle.included_title_slugs);
        if (titlesError) throw titlesError;
        const rows = titles.filter((title) => title.status === "available" && title.storage_key).map((title) => ({ order_id: order.id, title_slug: title.slug, source: "bundle", bundle_slug: skuSlug, storage_key: title.storage_key as string }));
        if (rows.length > 0) await supabase.from("order_items").insert(rows);
      }
      const { data: items, error: itemError } = await supabase.from("order_items").select("id,title_slug,storage_key,titles(title)").eq("order_id", order.id).returns<OrderItemRow[]>();
      if (itemError) throw itemError;
      const ttl = Number(Deno.env.get("DOWNLOAD_URL_TTL_SECONDS") ?? "86400");
      const expiresAt = Math.floor(Date.now() / 1000) + ttl;
      const siteUrl = requireEnv("SITE_URL");
      const secret = requireEnv("DOWNLOAD_TOKEN_SECRET");
      const receiptItems = await Promise.all(items.map(async (item) => ({ title: item.titles?.title ?? item.title_slug, downloadUrl: `${siteUrl}/download?token=${encodeURIComponent(await createDownloadToken({ orderItemId: item.id, expiresAt }, secret))}` })));
      await sendReceiptEmail({ to: customerEmail, items: receiptItems, total: session.amount_total ?? 0, currency: session.currency ?? "usd", siteUrl });
    }
    if (event.type === "charge.refunded") {
      const charge = event.data.object as Stripe.Charge;
      await supabase.from("orders").update({ status: "refunded" }).eq("stripe_payment_intent_id", typeof charge.payment_intent === "string" ? charge.payment_intent : "");
    }
    await supabase.from("webhook_events").update({ processed_at: new Date().toISOString() }).eq("stripe_event_id", event.id);
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("stripe-webhook failed", error);
    return jsonResponse({ error: "Webhook processing failed." }, 500);
  }
});
