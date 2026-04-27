import { siteConfig, type Series, type Title } from "./site";

const trimDescription = (value: string) => (value.length > 155 ? `${value.slice(0, 152)}...` : value);

export type SeoConfig = {
  title: string;
  description: string;
  canonicalPath: string;
  imagePath?: string;
};

export const getAbsoluteUrl = (path: string) => `https://${siteConfig.domain}${path.startsWith("/") ? path : `/${path}`}`;

export const getHomeSeo = (): SeoConfig => ({
  title: `${siteConfig.brandName} | Operator Playbooks`,
  description: trimDescription(siteConfig.brandPositioning),
  canonicalPath: "/",
  imagePath: "/og-image.png",
});

export const getTitleSeo = (title: Title): SeoConfig => ({
  title: `${title.title} | ${siteConfig.brandName}`,
  description: trimDescription(title.shortPitch),
  canonicalPath: `/titles/${title.slug}`,
  imagePath: title.coverImagePath,
});

export const getSeriesSeo = (series: Series): SeoConfig => ({
  title: `${series.name} | ${siteConfig.brandName}`,
  description: trimDescription(series.description),
  canonicalPath: `/series/${series.slug}`,
  imagePath: "/og-image.png",
});

export const getBundleSeo = (series: Series): SeoConfig => ({
  title: `${series.bundle?.title ?? series.name} | ${siteConfig.brandName}`,
  description: trimDescription(series.bundle?.description ?? series.description),
  canonicalPath: `/bundles/${series.bundle?.slug ?? series.slug}`,
  imagePath: "/og-image.png",
});
