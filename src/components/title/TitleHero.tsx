import type { Title } from "@/config/site";
import { formatPrice, getTitleSeriesTag } from "@/lib/catalog";
import { CheckoutButton } from "@/components/forms/CheckoutButton";
import { NotifyMeForm } from "@/components/forms/NotifyMeForm";
import { ComingSoonBadge } from "@/components/catalog/ComingSoonBadge";

export const TitleHero = ({ title }: { title: Title }) => {
  const tag = getTitleSeriesTag(title);
  const isComingSoon = title.status === "coming_soon";
  return (
    <section className="border-b border-border px-5 py-14 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div className="mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-lg border border-border bg-card shadow-codex">
          <img src={title.coverImagePath} alt={`${title.title} cover`} className="h-full w-full object-cover" />
        </div>
        <div>
          {isComingSoon ? <ComingSoonBadge /> : tag ? <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{tag}</p> : null}
          <h1 className="mt-5 font-heading text-5xl leading-none text-foreground md:text-7xl">{title.title}</h1>
          <p className="mt-5 text-xl leading-8 text-muted-foreground">{title.subtitle}</p>
          <p className="mt-6 max-w-3xl text-base leading-7 text-muted-foreground">{title.longDescription}</p>
          <div className="mt-8 rounded-lg border border-border bg-card p-5">
            <p className="text-sm font-semibold text-foreground">Built for</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{title.targetBuyer}</p>
          </div>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="font-heading text-4xl text-foreground">{isComingSoon ? "Coming Soon" : formatPrice(title.priceUsd)}</span>
            {isComingSoon ? <NotifyMeForm titleSlug={title.slug} /> : <CheckoutButton sku={{ type: "title", slug: title.slug }}>Buy now</CheckoutButton>}
          </div>
        </div>
      </div>
    </section>
  );
};
