import { siteConfig } from "@/config/site";

export const FaqSection = () => (
  <section className="px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">FAQ</p>
        <h2 className="mt-3 font-heading text-5xl text-foreground">Clear terms before checkout.</h2>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {siteConfig.faqItems.map((item) => (
          <article key={item.question} className="rounded-lg border border-border bg-card p-5">
            <h3 className="font-heading text-2xl text-card-foreground">{item.question}</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.answer}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
