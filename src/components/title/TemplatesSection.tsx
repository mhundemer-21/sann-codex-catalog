import type { Title } from "@/config/site";

export const TemplatesSection = ({ title }: { title: Title }) => (
  <section className="px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <h2 className="font-heading text-5xl text-foreground">Working files included.</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {title.templates.map((template) => (
          <article key={`${template.letter}-${template.title}`} className="rounded-lg border border-border bg-card p-5">
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Template {template.letter}</span>
            <h3 className="mt-3 font-heading text-2xl text-card-foreground">{template.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{template.description}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);
