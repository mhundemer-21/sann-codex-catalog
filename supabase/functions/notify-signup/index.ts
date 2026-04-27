import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";
import { z } from "https://deno.land/x/zod@v3.23.8/mod.ts";
import { corsHeaders, jsonResponse, requireEnv } from "../_shared/cors.ts";
import { sendNotifyConfirmationEmail } from "../_shared/email.ts";

const bodySchema = z.object({ titleSlug: z.string().min(1), email: z.string().email(), utm: z.record(z.string()).optional() });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  try {
    const parsed = bodySchema.safeParse(await req.json());
    if (!parsed.success) return jsonResponse({ error: "Notify request is invalid." }, 400);
    const supabase = createClient(requireEnv("SUPABASE_URL"), requireEnv("SUPABASE_SERVICE_ROLE_KEY"));
    const { data: title, error } = await supabase.from("titles").select("slug,title,status").eq("slug", parsed.data.titleSlug).maybeSingle();
    if (error) throw error;
    if (!title || title.status !== "coming_soon") return jsonResponse({ error: "This title is not open for launch notices." }, 404);
    await supabase.from("notify_signups").insert({ title_slug: parsed.data.titleSlug, email: parsed.data.email, utm: parsed.data.utm ?? null }).select().maybeSingle();
    await sendNotifyConfirmationEmail({ to: parsed.data.email, title: title.title, siteUrl: requireEnv("SITE_URL") });
    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("notify-signup failed", error);
    return jsonResponse({ ok: true });
  }
});
