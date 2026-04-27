import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import Stripe from "https://esm.sh/stripe@16.12.0?target=deno";
import { z } from "https://deno.land/x/zod@v3.23.8/mod.ts";
import { corsHeaders, jsonResponse, requireEnv } from "../_shared/cors.ts";

const bodySchema = z.object({ sku: z.object({ type: z.enum(["title", "bundle"]), slug: z.string().min(1) }), utm: z.record(z.string()).optional() });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) return jsonResponse({ error: "Checkout request is invalid." }, 400);
    const { sku, utm } = parsed.data;
    const supabase = createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"));
    const stripe = new Stripe(requireEnv("STRIPE_SECRET_KEY"), { apiVersion: "2024-06-20" });
    const table = sku.type === "title" ? "titles" : "bundles";
    const { data, error } = await supabase.from(table).select("slug,status,stripe_price_id,price_usd").eq("slug", sku.slug).maybeSingle();
    if (error) throw error;
    if (!data || ("status" in data && data.status === "coming_soon") || !data.stripe_price_id) return jsonResponse({ error: "This SKU is not available for checkout." }, 404);
    const siteUrl = requireEnv("SITE_URL");
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [{ price: data.stripe_price_id, quantity: 1 }],
      customer_creation: "always",
      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/${sku.type === "bundle" ? "bundles" : "titles"}/${sku.slug}`,
      allow_promotion_codes: false,
      metadata: { sku_type: sku.type, sku_slug: sku.slug },
    });
    const { error: insertError } = await supabase.from("orders").insert({ stripe_session_id: session.id, customer_email: "", amount_total_cents: 0, currency: "usd", status: "pending", utm: utm ?? null });
    if (insertError) throw insertError;
    return jsonResponse({ url: session.url });
  } catch (error) {
    console.error("create-checkout-session failed", error);
    return jsonResponse({ error: "Checkout could not be started." }, 500);
  }
});
