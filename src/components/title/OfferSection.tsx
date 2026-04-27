import type { Title } from "@/config/site";
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/catalog";
import { CheckoutButton } from "@/components/forms/CheckoutButton";
import { NotifyMeForm } from "@/components/forms/NotifyMeForm";

const refundLine = `30-day satisfaction guarantee. Email ${siteConfig.supportEmail} within ${siteConfig.refundPolicyDays} days for a full refund.`;

export const OfferSection = ({ title }: { title: Title }) => (
  <section className="px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-7xl rounded-lg border border-primary/40 bg-accent p-8 shadow-codex">
      <h2 className="font-heading text-5xl text-accent-foreground">Buy once. Run it forever.</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">Every Sann Codex title is a one-time purchase. {refundLine}</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <span className="font-heading text-4xl text-foreground">{title.status === "coming_soon" ? "Coming Soon" : formatPrice(title.priceUsd)}</span>
        {title.status === "coming_soon" ? <NotifyMeForm titleSlug={title.slug} /> : <CheckoutButton sku={{ type: "title", slug: title.slug }}>Buy now</CheckoutButton>}
      </div>
    </div>
  </section>
);
