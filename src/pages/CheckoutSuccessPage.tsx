import { Link, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { SeoHead } from "@/components/seo/SeoHead";
import { useOrderBySession } from "@/hooks/useOrderBySession";
import { siteConfig } from "@/config/site";

type PaidOrder = { orderId: string; items: { titleSlug: string; title: string; downloadToken: string }[] };

const isPaidOrder = (value: unknown): value is PaidOrder =>
  Boolean(value && typeof value === "object" && "items" in value && Array.isArray((value as { items?: unknown }).items));

export const CheckoutSuccessPage = () => {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const order = useOrderBySession(sessionId);
  const paidOrder = isPaidOrder(order.data) ? order.data : null;
  return (
    <>
      <SeoHead config={{ title: `Checkout complete | ${siteConfig.brandName}`, description: "Access your Sann Codex download links.", canonicalPath: "/checkout/success" }} />
      <main className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-lg border border-border bg-card p-8 shadow-codex">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Checkout complete</p>
          <h1 className="mt-4 font-heading text-5xl text-card-foreground">Your operating files are being fulfilled.</h1>
          {!sessionId ? <p className="mt-4 text-muted-foreground">No checkout session was provided. Use the download re-issue page if you need a fresh link.</p> : null}
          {order.isLoading ? <div className="mt-8"><LoadingSpinner label="Waiting on Stripe confirmation" /></div> : null}
          {order.data && "pending" in order.data ? <p className="mt-6 text-muted-foreground">Stripe has not confirmed fulfillment yet. This page checks again automatically.</p> : null}
          {paidOrder ? <div className="mt-8 grid gap-3">{paidOrder.items.map((item) => <Button key={item.downloadToken} asChild variant="outline"><Link to={`/download?token=${encodeURIComponent(item.downloadToken)}`}>{item.title}</Link></Button>)}</div> : null}
          {order.isError ? <p className="mt-6 text-destructive">{order.error.message}</p> : null}
        </div>
      </main>
    </>
  );
};
