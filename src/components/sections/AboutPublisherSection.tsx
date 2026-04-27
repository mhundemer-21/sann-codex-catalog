import { siteConfig } from "@/config/site";

export const AboutPublisherSection = () => (
  <section className="border-y border-border bg-secondary/35 px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-5xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Publisher standard</p>
      <p className="mt-4 font-heading text-4xl leading-tight text-foreground md:text-5xl">Every Sann Codex title is written by an operator who has run the system being taught. The titles include the templates the operator actually uses - subcontractor agreements, pricing calculators, dispatch scripts, weekly dashboards. Buyers get the playbook and the working files. One purchase. Yours forever.</p>
      <p className="mt-6 text-muted-foreground">{siteConfig.authorBioShort}</p>
    </div>
  </section>
);
