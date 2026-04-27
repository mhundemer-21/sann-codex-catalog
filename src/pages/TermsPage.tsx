import { siteConfig } from "@/config/site";
import { SeoHead } from "@/components/seo/SeoHead";

export const TermsPage = () => (
  <>
    <SeoHead config={{ title: `Terms | ${siteConfig.brandName}`, description: "Purchases are one-time digital product purchases. Buyers are responsible for using the materials lawfully in their operating entity. Sann Co", canonicalPath: "/terms" }} />
    <main className="px-5 py-20 lg:px-8">
      <article className="mx-auto max-w-4xl rounded-lg border border-border bg-card p-8 shadow-plate">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{siteConfig.legalEntity}</p>
        <h1 className="mt-4 font-heading text-6xl text-card-foreground">Terms</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">Purchases are one-time digital product purchases. Buyers are responsible for using the materials lawfully in their operating entity. Sann Codex may update catalog pages, pricing, and fulfillment methods before launch and during normal operations.</p>
        <p className="mt-6 text-muted-foreground">Questions go to <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.</p>
      </article>
    </main>
  </>
);
