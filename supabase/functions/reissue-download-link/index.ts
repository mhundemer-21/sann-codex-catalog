import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { z } from "https://deno.land/x/zod@v3.23.8/mod.ts";
import { corsHeaders, jsonResponse, requireEnv } from "../_shared/cors.ts";
import { createDownloadToken } from "../_shared/catalog.ts";
import { sendReceiptEmail } from "../_shared/email.ts";

const bodySchema = z.object({ email: z.string().email() });
type ItemRow = { id: string; title_slug: string; titles: { title: string } | null };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) return jsonResponse({ ok: true });
    const supabase = createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"));
    const { data: order, error } = await supabase.from("orders").select("id,amount_total_cents,currency").eq("customer_email", parsed.data.email).eq("status", "paid").order("paid_at", { ascending: false }).limit(1).maybeSingle();
    if (error) throw error;
    if (!order) return jsonResponse({ ok: true });
    const { data: items, error: itemError } = await supabase.from("order_items").select("id,title_slug,titles(title)").eq("order_id", order.id).returns<ItemRow[]>();
    if (itemError) throw itemError;
    const expiresAt = Math.floor(Date.now() / 1000) + Number(Deno.env.get("DOWNLOAD_URL_TTL_SECONDS") ?? "86400");
    const siteUrl = requireEnv("SITE_URL");
    const secret = requireEnv("DOWNLOAD_TOKEN_SECRET");
    const receiptItems = await Promise.all(items.map(async (item) => ({ title: item.titles?.title ?? item.title_slug, downloadUrl: `${siteUrl}/download?token=${encodeURIComponent(await createDownloadToken({ orderItemId: item.id, expiresAt }, secret))}` })));
    await sendReceiptEmail({ to: parsed.data.email, items: receiptItems, total: order.amount_total_cents, currency: order.currency, siteUrl });
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("reissue-download-link failed", error);
    return jsonResponse({ ok: true });
  }
});
