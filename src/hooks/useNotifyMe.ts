import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/lib/supabase";
import { trackEvent } from "@/lib/analytics";
import type { UtmParams } from "./useUtmParams";

const notifyResponseSchema = z.object({ ok: z.literal(true) });

export const useNotifyMe = () =>
  useMutation({
    mutationFn: async ({ titleSlug, email, utm }: { titleSlug: string; email: string; utm: UtmParams }) => {
      const { data, error } = await supabase.functions.invoke("notify-signup", { body: { titleSlug, email, utm } });
      if (error) throw new Error("Notify signup could not be saved. Please try again.");
      const parsed = notifyResponseSchema.safeParse(data);
      if (!parsed.success) throw new Error("Notify signup returned an invalid response.");
      trackEvent("notify_signup", { title_slug: titleSlug });
      return parsed.data;
    },
  });
