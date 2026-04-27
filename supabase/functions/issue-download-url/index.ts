import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { z } from "https://deno.land/x/zod@v3.23.8/mod.ts";
import { corsHeaders, jsonResponse, requireEnv } from "../_shared/cors.ts";
import { verifyDownloadToken } from "../_shared/catalog.ts";

const bodySchema = z.object({ token: z.string().min(1) });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) return jsonResponse({ error: "Download token is invalid." }, 400);
    const payload = await verifyDownloadToken(parsed.data.token, requireEnv("DOWNLOAD_TOKEN_SECRET"));
    if (!payload) return jsonResponse({ error: "Download token expired or invalid." }, 401);
    const supabase = createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"));
    const { data: item, error } = await supabase.from("order_items").select("id,order_id,storage_key").eq("id", payload.orderItemId).single();
    if (error) throw error;
    const path = item.storage_key.replace(/^fulfillment\//, "");
    const { data: signed, error: signedError } = await supabase.storage.from("fulfillment").createSignedUrl(path, 300);
    if (signedError) throw signedError;
    const expiresAt = new Date(Date.now() + 300000).toISOString();
    await supabase.from("downloads").insert({ order_id: item.order_id, order_item_id: item.id, signed_url_expires_at: expiresAt, ip: req.headers.get("x-forwarded-for"), user_agent: req.headers.get("user-agent") });
    return jsonResponse({ url: signed.signedUrl, expiresAt });
  } catch (error) {
    console.error("issue-download-url failed", error);
    return jsonResponse({ error: "Download URL could not be issued." }, 500);
  }
});
