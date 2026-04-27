import { siteConfig } from "@/config/site";
import { SeoHead } from "@/components/seo/SeoHead";

export const RefundPage = () => (
  <>
    <SeoHead config={{ title: `Refund | ${siteConfig.brandName}`, description: "Every Sann Codex title carries a 30-day money-back guarantee. Email support within 30 days of purchase with the checkout email and title pur", canonicalPath: "/refund" }} />
    <main className="px-5 py-20 lg:px-8">
      <article className="mx-auto max-w-4xl rounded-lg border border-border bg-card p-8 shadow-plate">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{siteConfig.legalEntity}</p>
        <h1 className="mt-4 font-heading text-6xl text-card-foreground">Refund</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">Every Sann Codex title carries a 30-day money-back guarantee. Email support within 30 days of purchase with the checkout email and title purchased. Approved refunds are processed back through Stripe.</p>
        <p className="mt-6 text-muted-foreground">Questions go to <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.</p>
      </article>
    </main>
  </>
);
