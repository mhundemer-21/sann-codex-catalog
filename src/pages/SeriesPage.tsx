import { Link, useParams } from "react-router-dom";
import { getSeriesSeo } from "@/config/seo";
import { BundleCard } from "@/components/catalog/BundleCard";
import { TitleCard } from "@/components/catalog/TitleCard";
import { SeoHead } from "@/components/seo/SeoHead";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { getSeriesBySlug, getTitlesForSeries } from "@/lib/catalog";

export const SeriesPage = () => {
  const { seriesSlug } = useParams();
  const series = getSeriesBySlug(seriesSlug);
  if (!series) return <FinalCtaSection buttonLabel="Return home" to="/" />;
  const titles = getTitlesForSeries(series.slug);
  const jsonLd = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: "/" }, { "@type": "ListItem", position: 2, name: series.name, item: `/series/${series.slug}` }] }];
  return (
    <>
      <SeoHead config={getSeriesSeo(series)} jsonLd={jsonLd} />
      <section className="border-b border-border px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Series</p>
          <h1 className="mt-4 font-heading text-6xl text-foreground md:text-8xl">{series.name}</h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-muted-foreground">{series.description}</p>
          {series.bundle ? <Link className="mt-8 inline-block text-primary underline-offset-4 hover:underline" to={`/bundles/${series.bundle.slug}`}>View the bundle SKU</Link> : null}
        </div>
      </section>
      <section className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {titles.map((title) => <TitleCard key={title.slug} title={title} />)}
        </div>
      </section>
      <section className="px-5 py-6 lg:px-8"><div className="mx-auto max-w-7xl"><BundleCard series={series} /></div></section>
      <FinalCtaSection />
    </>
  );
};
