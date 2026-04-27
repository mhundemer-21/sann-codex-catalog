import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const reissueResponseSchema = z.object({ ok: z.literal(true) });

export const useReissueDownload = () =>
  useMutation({
    mutationFn: async (email: string) => {
      const { data, error } = await supabase.functions.invoke("reissue-download-link", { body: { email } });
      if (error) throw new Error("Download link re-issue could not be processed. Please contact support.");
      const parsed = reissueResponseSchema.safeParse(data);
      if (!parsed.success) throw new Error("Download re-issue returned an invalid response.");
      return parsed.data;
    },
  });
