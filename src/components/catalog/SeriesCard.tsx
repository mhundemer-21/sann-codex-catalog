import { Link } from "react-router-dom";
import type { Series } from "@/config/site";
import { getTitlesForSeries } from "@/lib/catalog";
import { Button } from "@/components/ui/button";

export const SeriesCard = ({ series }: { series: Series }) => {
  const titles = getTitlesForSeries(series.slug);
  return (
    <article className="rounded-lg border border-border bg-card p-6 shadow-plate">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Series</p>
      <h3 className="mt-3 font-heading text-4xl text-card-foreground">{series.name}</h3>
      <p className="mt-3 text-muted-foreground">{series.tagline}</p>
      <div className="mt-6 grid grid-cols-5 gap-2" aria-label="Series volumes">
        {titles.map((title) => (
          <div key={title.slug} className="rounded border border-border bg-secondary/60 px-2 py-3 text-center text-xs text-muted-foreground">
            Vol. {title.volumeNumber}
          </div>
        ))}
      </div>
      <Button asChild className="mt-6">
        <Link to={`/series/${series.slug}`}>View series</Link>
      </Button>
    </article>
  );
};
