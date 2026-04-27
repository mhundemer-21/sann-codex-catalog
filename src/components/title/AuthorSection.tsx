import { siteConfig } from "@/config/site";

export const AuthorSection = () => (
  <section className="border-y border-border bg-secondary/30 px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-4xl">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Author</p>
      <h2 className="mt-3 font-heading text-5xl text-foreground">{siteConfig.authorName}</h2>
      <p className="mt-4 text-lg leading-8 text-muted-foreground">{siteConfig.authorBioShort}</p>
    </div>
  </section>
);
