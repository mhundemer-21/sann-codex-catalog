import { siteConfig } from "@/config/site";
import { SeoHead } from "@/components/seo/SeoHead";

export const PrivacyPage = () => (
  <>
    <SeoHead config={{ title: `Privacy | ${siteConfig.brandName}`, description: "Sann Codex collects checkout, download, analytics, and notify-signup data needed to sell and fulfill digital products. Payment card data is ", canonicalPath: "/privacy" }} />
    <main className="px-5 py-20 lg:px-8">
      <article className="mx-auto max-w-4xl rounded-lg border border-border bg-card p-8 shadow-plate">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{siteConfig.legalEntity}</p>
        <h1 className="mt-4 font-heading text-6xl text-card-foreground">Privacy</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">Sann Codex collects checkout, download, analytics, and notify-signup data needed to sell and fulfill digital products. Payment card data is handled by Stripe. Download and notify records are used for fulfillment, support, fraud prevention, and operational reporting.</p>
        <p className="mt-6 text-muted-foreground">Questions go to <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.</p>
      </article>
    </main>
  </>
);
