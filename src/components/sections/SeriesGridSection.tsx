import { allSeries } from "@/lib/catalog";
import { SeriesCard } from "@/components/catalog/SeriesCard";

export const SeriesGridSection = () => (
  <section className="px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Series</p>
        <h2 className="mt-3 font-heading text-5xl text-foreground">Built as operating systems.</h2>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {allSeries.map((series) => <SeriesCard key={series.slug} series={series} />)}
      </div>
    </div>
  </section>
);
