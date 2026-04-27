import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/lib/supabase";
import { trackEvent } from "@/lib/analytics";
import type { UtmParams } from "./useUtmParams";

const checkoutResponseSchema = z.object({ url: z.string().url() });

export type CheckoutSku = { type: "title" | "bundle"; slug: string };

export const useCheckout = () =>
  useMutation({
    mutationFn: async ({ sku, utm }: { sku: CheckoutSku; utm: UtmParams }) => {
      const { data, error } = await supabase.functions.invoke("create-checkout-session", { body: { sku, utm } });
      if (error) throw new Error("Checkout could not be started. Please try again or contact support.");
      const parsed = checkoutResponseSchema.safeParse(data);
      if (!parsed.success) throw new Error("Checkout returned an invalid redirect. Please contact support.");
      trackEvent("begin_checkout", { sku_type: sku.type, sku_slug: sku.slug });
      window.location.assign(parsed.data.url);
    },
  });
