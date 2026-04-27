import { Link } from "react-router-dom";
import type { Series } from "@/config/site";
import { formatPrice } from "@/lib/catalog";
import { Button } from "@/components/ui/button";

export const BundleCard = ({ series }: { series: Series }) => {
  if (!series.bundle) return null;
  return (
    <article className="rounded-lg border border-primary/45 bg-accent p-6 shadow-codex">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Bundle SKU</p>
      <h3 className="mt-3 font-heading text-4xl text-accent-foreground">{series.bundle.title}</h3>
      <p className="mt-3 max-w-3xl text-muted-foreground">{series.bundle.description}</p>
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="font-heading text-3xl text-foreground">{formatPrice(series.bundle.priceUsd)}</span>
        <Button asChild>
          <Link to={`/bundles/${series.bundle.slug}`}>View bundle</Link>
        </Button>
      </div>
    </article>
  );
};
