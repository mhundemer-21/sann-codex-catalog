import { useEffect } from "react";
import { getAbsoluteUrl, type SeoConfig } from "@/config/seo";

const setMeta = (name: string, content: string, property = false) => {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    if (property) element.setAttribute("property", name);
    else element.setAttribute("name", name);
    document.head.appendChild(element);
  }
  element.content = content;
};

export const SeoHead = ({ config, jsonLd = [] }: { config: SeoConfig; jsonLd?: object[] }) => {
  useEffect(() => {
    const canonicalUrl = getAbsoluteUrl(config.canonicalPath);
    document.title = config.title;
    setMeta("description", config.description);
    setMeta("og:title", config.title, true);
    setMeta("og:description", config.description, true);
    setMeta("og:url", canonicalUrl, true);
    setMeta("og:type", "website", true);
    setMeta("og:image", getAbsoluteUrl(config.imagePath ?? "/og-image.png"), true);
    setMeta("twitter:card", "summary_large_image");

    let canonical = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    document.querySelectorAll("script[data-sann-jsonld]").forEach((node) => node.remove());
    jsonLd.forEach((entry) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.sannJsonld = "true";
      script.text = JSON.stringify(entry);
      document.head.appendChild(script);
    });
  }, [config, jsonLd]);

  return null;
};
