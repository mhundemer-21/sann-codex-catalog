import { siteConfig } from "@/config/site";
import { SeoHead } from "@/components/seo/SeoHead";

export const LicensePage = () => (
  <>
    <SeoHead config={{ title: `License | ${siteConfig.brandName}`, description: "Sann Codex files are licensed for the buyer and the buyer's operating entity. They may be used in that business. They may not be resold, red", canonicalPath: "/license" }} />
    <main className="px-5 py-20 lg:px-8">
      <article className="mx-auto max-w-4xl rounded-lg border border-border bg-card p-8 shadow-plate">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{siteConfig.legalEntity}</p>
        <h1 className="mt-4 font-heading text-6xl text-card-foreground">License</h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">Sann Codex files are licensed for the buyer and the buyer's operating entity. They may be used in that business. They may not be resold, redistributed, transferred, republished, or used to create a competing product.</p>
        <p className="mt-6 text-muted-foreground">Questions go to <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.</p>
      </article>
    </main>
  </>
);
