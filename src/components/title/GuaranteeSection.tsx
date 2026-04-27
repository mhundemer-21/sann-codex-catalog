import { siteConfig } from "@/config/site";

export const GuaranteeSection = () => (
  <section className="px-5 py-12 lg:px-8">
    <div className="mx-auto max-w-7xl rounded-lg border border-border bg-card p-6">
      <h2 className="font-heading text-3xl text-card-foreground">{siteConfig.refundPolicy.headline}</h2>
      <p className="mt-2 text-muted-foreground">Email {siteConfig.supportEmail} within {siteConfig.refundPolicyDays} days for a full refund.</p>
    </div>
  </section>
);
