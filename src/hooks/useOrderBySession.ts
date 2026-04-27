import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { supabase } from "@/lib/supabase";

const orderResponseSchema = z.union([
  z.object({ pending: z.literal(true) }),
  z.object({ orderId: z.string().uuid(), items: z.array(z.object({ titleSlug: z.string(), title: z.string(), downloadToken: z.string() })) }),
]);

export type OrderBySessionResult = z.infer<typeof orderResponseSchema>;

export const useOrderBySession = (sessionId: string | null) =>
  useQuery<OrderBySessionResult>({
    queryKey: ["order-by-session", sessionId],
    enabled: Boolean(sessionId),
    refetchInterval: (query) => (query.state.data && "pending" in query.state.data ? 2000 : false),
    queryFn: async () => {
      const { data, error } = await supabase.functions.invoke("get-order-by-session", { body: { sessionId } });
      if (error) throw new Error("Order status could not be loaded yet. Refresh this page in a moment.");
      const parsed = orderResponseSchema.safeParse(data);
      if (!parsed.success) throw new Error("Order status returned an invalid response.");
      return parsed.data;
    },
  });
