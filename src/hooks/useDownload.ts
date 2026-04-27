import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const downloadResponseSchema = z.object({ url: z.string().url(), expiresAt: z.string() });

export const useDownload = () =>
  useMutation({
    mutationFn: async (token: string) => {
      const { data, error } = await supabase.functions.invoke("issue-download-url", { body: { token } });
      if (error) throw new Error("This download link is expired or invalid. Re-issue your download link below.");
      const parsed = downloadResponseSchema.safeParse(data);
      if (!parsed.success) throw new Error("Download service returned an invalid link.");
      window.location.assign(parsed.data.url);
      return parsed.data;
    },
  });
