import { useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { SeoHead } from "@/components/seo/SeoHead";

const STOP_GETTING_BURNED_SLUG = "stop-getting-burned";
const STOP_GETTING_BURNED_REFERRER = `/titles/${STOP_GETTING_BURNED_SLUG}`;

const shouldShowEarningsDisclaimer = (search: string): boolean => {
  const params = new URLSearchParams(search);
  const utmSource = params.get("utm_source")?.toLowerCase() ?? "";
  const referrer = params.get("referrer")?.toLowerCase() ?? "";
  const source = params.get("source")?.toLowerCase() ?? "";
  return utmSource === "sgb" || referrer.includes(STOP_GETTING_BURNED_SLUG) || referrer.includes(STOP_GETTING_BURNED_REFERRER) || source === "sgb";
};

export const RefundPage = () => {
  const location = useLocation();
  const showEarningsDisclaimer = useMemo(() => shouldShowEarningsDisclaimer(location.search), [location.search]);

  return (
    <>
      <SeoHead config={{ title: `Refund | ${siteConfig.brandName}`, description: siteConfig.refundPolicy.headline, canonicalPath: "/refund" }} />
      <main className="px-5 py-20 lg:px-8">
        <article className="mx-auto max-w-4xl rounded-lg border border-border bg-card p-8 shadow-plate">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{siteConfig.legalEntity}</p>
          <h1 className="mt-4 font-heading text-6xl text-card-foreground">{siteConfig.refundPolicy.headline}</h1>
          <div className="mt-10 space-y-8">
            {siteConfig.refundPolicy.sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-heading text-3xl text-card-foreground">{section.title}</h2>
                <p className="mt-3 leading-7 text-muted-foreground">{section.body}</p>
              </section>
            ))}
          </div>
          <p className="mt-10 text-muted-foreground">Questions go to <a className="text-primary underline-offset-4 hover:underline" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>.</p>
          {showEarningsDisclaimer ? <p className="mt-10 border-t border-border pt-5 text-xs leading-6 text-muted-foreground">{siteConfig.refundPolicy.earningsDisclaimer}</p> : null}
          <p className="mt-6 text-xs text-muted-foreground"><Link className="text-primary underline-offset-4 hover:underline" to="/titles/stop-getting-burned?utm_source=sgb">Stop Getting Burned</Link></p>
        </article>
      </main>
    </>
  );
};