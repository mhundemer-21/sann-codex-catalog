import { Link } from "react-router-dom";
import type { Title } from "@/config/site";
import { formatPrice, getTitleSeriesTag } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { ComingSoonBadge } from "./ComingSoonBadge";

export const TitleCard = ({ title }: { title: Title }) => {
  const tag = getTitleSeriesTag(title);
  const isComingSoon = title.status === "coming_soon";

  return (
    <article className={`group flex h-full flex-col overflow-hidden rounded-lg border bg-card shadow-plate transition-all duration-300 hover:-translate-y-1 hover:shadow-codex ${isComingSoon ? "border-primary/50 saturate-50" : "border-border"}`}>
      <Link to={`/titles/${title.slug}`} className="block aspect-square overflow-hidden bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <img src={title.squareCoverImagePath} alt={`${title.title} square cover`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="min-h-8">
          {isComingSoon ? <ComingSoonBadge /> : tag ? <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">{tag}</p> : null}
        </div>
        <h3 className="mt-3 font-heading text-2xl leading-tight text-card-foreground">{title.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{title.shortPitch}</p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-foreground">{isComingSoon ? "Coming Soon" : formatPrice(title.priceUsd)}</span>
          <Button asChild variant={isComingSoon ? "outline" : "default"}>
            <Link to={isComingSoon ? `/notify/${title.slug}` : `/titles/${title.slug}`}>{isComingSoon ? "Notify Me" : "View"}</Link>
          </Button>
        </div>
      </div>
    </article>
  );
};
