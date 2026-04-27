import { useMemo } from "react";
import { useParams } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { getAbsoluteUrl, getBundleSeo } from "@/config/seo";
import { CheckoutButton } from "@/components/forms/CheckoutButton";
import { TitleCard } from "@/components/catalog/TitleCard";
import { SeoHead } from "@/components/seo/SeoHead";
import { FaqSection } from "@/components/sections/FaqSection";
import { formatPrice, getBundleBySlug, getBundleTitles, getSeriesBySlug, getTitleBySlug } from "@/lib/catalog";
import { NotFoundPage } from "./NotFoundPage";

export const BundlePage = () => {
  const { bundleSlug } = useParams();
  const bundle = getBundleBySlug(bundleSlug);
  const series = getSeriesBySlug(bundle?.seriesSlug);
  const titles = bundle ? getBundleTitles(bundle) : [];
  const futureTitle = getTitleBySlug("wrench-ledger-fire-life-safety");
  const jsonLd = useMemo(() => bundle && series ? [
    { "@context": "https://schema.org", "@type": "Product", name: bundle.title, description: bundle.description, image: getAbsoluteUrl("/og-image.png"), brand: siteConfig.brandName, offers: { "@type": "Offer", price: bundle.priceUsd ?? 0, priceCurrency: "USD", availability: "https://schema.org/InStock", url: getAbsoluteUrl(`/bundles/${bundle.slug}`) } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: getAbsoluteUrl("/") }, { "@type": "ListItem", position: 2, name: series.name, item: getAbsoluteUrl(`/series/${series.slug}`) }, { "@type": "ListItem", position: 3, name: bundle.title, item: getAbsoluteUrl(`/bundles/${bundle.slug}`) }] }
  ] : [], [bundle, series]);
  if (!bundle || !series) return <NotFoundPage />;
  return (
    <>
      <SeoHead config={getBundleSeo(series)} jsonLd={jsonLd} />
      <section className="border-b border-border px-5 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Bundle SKU</p>
          <h1 className="mt-4 font-heading text-6xl text-foreground md:text-8xl">{bundle.title}</h1>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-muted-foreground">{bundle.description}</p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center"><span className="font-heading text-4xl text-foreground">{formatPrice(bundle.priceUsd)}</span><CheckoutButton sku={{ type: "bundle", slug: bundle.slug }}>Buy bundle</CheckoutButton></div>
        </div>
      </section>
      <section className="px-5 py-16 lg:px-8"><div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-4">{titles.map((title) => <TitleCard key={title.slug} title={title} />)}</div></section>
      {futureTitle ? <section className="border-y border-border bg-secondary/30 px-5 py-12 lg:px-8"><div className="mx-auto max-w-7xl"><h2 className="font-heading text-4xl text-foreground">Future grant included.</h2><p className="mt-3 max-w-3xl text-muted-foreground">{futureTitle.title} is added to your library at no additional cost when it ships.</p></div></section> : null}
      <section className="px-5 py-16 lg:px-8"><div className="mx-auto max-w-7xl rounded-lg border border-primary/40 bg-accent p-8 shadow-codex"><h2 className="font-heading text-5xl text-accent-foreground">Buy once. Run it forever.</h2><p className="mt-4 text-muted-foreground">Every Sann Codex title is a one-time purchase. 30-day money-back guarantee.</p><div className="mt-8"><CheckoutButton sku={{ type: "bundle", slug: bundle.slug }}>Buy bundle</CheckoutButton></div></div></section>
      <FaqSection />
    </>
  );
};
