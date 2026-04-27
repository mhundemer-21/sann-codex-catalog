import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { getAbsoluteUrl, getTitleSeo } from "@/config/seo";
import { SeoHead } from "@/components/seo/SeoHead";
import { AuthorSection } from "@/components/title/AuthorSection";
import { ContentsSection } from "@/components/title/ContentsSection";
import { GuaranteeSection } from "@/components/title/GuaranteeSection";
import { OfferSection } from "@/components/title/OfferSection";
import { OutcomesSection } from "@/components/title/OutcomesSection";
import { TemplatesSection } from "@/components/title/TemplatesSection";
import { TitleFaqSection } from "@/components/title/TitleFaqSection";
import { TitleHero } from "@/components/title/TitleHero";
import { getTitleBySlug } from "@/lib/catalog";
import { NotFoundPage } from "./NotFoundPage";

export const TitlePage = () => {
  const { titleSlug } = useParams();
  const title = getTitleBySlug(titleSlug);
  const jsonLd = useMemo(() => title ? [
    { "@context": "https://schema.org", "@type": "Product", name: title.title, description: title.shortPitch, image: getAbsoluteUrl(title.coverImagePath), brand: siteConfig.brandName, offers: { "@type": "Offer", price: title.priceUsd ?? 0, priceCurrency: "USD", availability: title.status === "available" ? "https://schema.org/InStock" : "https://schema.org/PreOrder", url: getAbsoluteUrl(`/titles/${title.slug}`) } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: getAbsoluteUrl("/") }, { "@type": "ListItem", position: 2, name: title.title, item: getAbsoluteUrl(`/titles/${title.slug}`) }] }
  ] : [], [title]);
  if (!title) return <NotFoundPage />;
  return (
    <>
      <SeoHead config={getTitleSeo(title)} jsonLd={jsonLd} />
      <TitleHero title={title} />
      <OutcomesSection title={title} />
      <ContentsSection title={title} />
      <TemplatesSection title={title} />
      <AuthorSection />
      <GuaranteeSection />
      <OfferSection title={title} />
      <TitleFaqSection />
      {title.marketingDisclaimer ? <section className="px-5 pb-12 lg:px-8"><div className="mx-auto max-w-7xl border-t border-border pt-5 text-xs leading-6 text-muted-foreground"><p>{title.marketingDisclaimer}</p><Link className="mt-3 inline-block text-primary underline-offset-4 hover:underline" to="/refund?utm_source=sgb">Refund policy</Link></div></section> : null}
    </>
  );
};
