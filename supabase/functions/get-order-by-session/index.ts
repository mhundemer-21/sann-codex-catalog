import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { z } from "https://deno.land/x/zod@v3.23.8/mod.ts";
import { corsHeaders, jsonResponse, requireEnv } from "../_shared/cors.ts";
import { createDownloadToken } from "../_shared/catalog.ts";

const bodySchema = z.object({ sessionId: z.string().min(1) });
type ItemRow = { id: string; title_slug: string; titles: { title: string } | null };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) return jsonResponse({ error: "Session request is invalid." }, 400);
    const supabase = createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"));
    const { data: order, error } = await supabase.from("orders").select("id,status").eq("stripe_session_id", parsed.data.sessionId).maybeSingle();
    if (error) throw error;
    if (!order || order.status !== "paid") return jsonResponse({ pending: true }, 202);
    const { data: items, error: itemError } = await supabase.from("order_items").select("id,title_slug,titles(title)").eq("order_id", order.id).returns<ItemRow[]>();
    if (itemError) throw itemError;
    const expiresAt = Math.floor(Date.now() / 1000) + Number(Deno.env.get("DOWNLOAD_URL_TTL_SECONDS") ?? "86400");
    const secret = requireEnv("DOWNLOAD_TOKEN_SECRET");
    return jsonResponse({ orderId: order.id, items: await Promise.all(items.map(async (item) => ({ titleSlug: item.title_slug, title: item.titles?.title ?? item.title_slug, downloadToken: await createDownloadToken({ orderItemId: item.id, expiresAt }, secret) }))) });
  } catch (error) {
    console.error("get-order-by-session failed", error);
    return jsonResponse({ error: "Order lookup failed." }, 500);
  }
});
