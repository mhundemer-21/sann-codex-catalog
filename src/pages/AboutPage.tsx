import { siteConfig } from "@/config/site";
import { SeoHead } from "@/components/seo/SeoHead";
import { AboutPublisherSection } from "@/components/sections/AboutPublisherSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

export const AboutPage = () => (
  <>
    <SeoHead config={{ title: `About | ${siteConfig.brandName}`, description: siteConfig.authorBioShort, canonicalPath: "/about" }} />
    <section className="px-5 py-20 lg:px-8"><div className="mx-auto max-w-5xl"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">About</p><h1 className="mt-4 font-heading text-7xl text-foreground">{siteConfig.brandName}</h1><p className="mt-6 text-lg leading-8 text-muted-foreground">{siteConfig.brandPositioning}</p></div></section>
    <AboutPublisherSection />
    <FinalCtaSection />
  </>
);
