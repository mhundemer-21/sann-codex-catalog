import type { Title } from "@/config/site";

export const OutcomesSection = ({ title }: { title: Title }) => (
  <section className="px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <h2 className="font-heading text-5xl text-foreground">What this changes in the operation.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {title.outcomes.map((outcome, index) => (
          <div key={outcome} className="rounded-lg border border-border bg-card p-5">
            <span className="font-heading text-3xl text-primary">{String(index + 1).padStart(2, "0")}</span>
            <p className="mt-3 text-muted-foreground">{outcome}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);
