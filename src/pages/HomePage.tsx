import { siteConfig } from "@/config/site";
import { getHomeSeo } from "@/config/seo";
import { BundleCard } from "@/components/catalog/BundleCard";
import { SeoHead } from "@/components/seo/SeoHead";
import { AboutPublisherSection } from "@/components/sections/AboutPublisherSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { SeriesGridSection } from "@/components/sections/SeriesGridSection";
import { TitlesGridSection } from "@/components/sections/TitlesGridSection";

export const HomePage = () => (
  <>
    <SeoHead config={getHomeSeo()} />
    <HeroSection />
    <SeriesGridSection />
    <TitlesGridSection mode="standalone" />
    <section className="px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {siteConfig.series.map((series) => <BundleCard key={series.slug} series={series} />)}
      </div>
    </section>
    <AboutPublisherSection />
    <FaqSection />
    <FinalCtaSection />
  </>
);
