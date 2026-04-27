import { siteConfig, type Series, type Title } from "@/config/site";

export type Bundle = NonNullable<Series["bundle"]> & { seriesSlug: string };

export const allTitles = [...siteConfig.titles];
export const allSeries = [...siteConfig.series];

export const getTitleBySlug = (titleSlug: string | undefined): Title | undefined =>
  allTitles.find((title) => title.slug === titleSlug);

export const getSeriesBySlug = (seriesSlug: string | undefined): Series | undefined =>
  allSeries.find((series) => series.slug === seriesSlug);

export const getSeriesForTitle = (title: Title): Series | undefined =>
  title.seriesSlug ? getSeriesBySlug(title.seriesSlug) : undefined;

export const getTitlesForSeries = (seriesSlug: string): Title[] =>
  allTitles.filter((title) => title.seriesSlug === seriesSlug).sort((a, b) => (a.volumeNumber ?? 0) - (b.volumeNumber ?? 0));

export const standaloneTitles = allTitles.filter((title) => title.seriesSlug === null);

export const getBundleBySlug = (bundleSlug: string | undefined): Bundle | undefined => {
  const series = allSeries.find((entry) => entry.bundle?.slug === bundleSlug);
  return series?.bundle ? { ...series.bundle, seriesSlug: series.slug } : undefined;
};

export const getBundleTitles = (bundle: Bundle): Title[] =>
  bundle.includedTitleSlugs.map((slug) => getTitleBySlug(slug)).filter((title): title is Title => Boolean(title));

export const formatPrice = (priceUsd: number | null): string => {
  if (priceUsd === null) return "Price set before launch";
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(priceUsd);
};

export const getTitleSeriesTag = (title: Title): string | null => {
  const series = getSeriesForTitle(title);
  if (!series || title.volumeNumber === null) return null;
  return `${series.name.toUpperCase()} - VOL. ${title.volumeNumber}`;
};

export const testimonials = [] satisfies { quote: string; name: string; role: string }[];
export const shouldRenderTestimonials = testimonials.every((testimonial) => testimonial.quote.trim().length > 0);
