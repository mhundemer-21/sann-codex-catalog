import type { Title } from "@/config/site";

export const ContentsSection = ({ title }: { title: Title }) => (
  <section className="border-y border-border bg-secondary/30 px-5 py-16 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <h2 className="font-heading text-5xl text-foreground">Inside the playbook.</h2>
      <div className="mt-8 grid gap-3">
        {title.contents.map((content) => (
          <article key={`${content.module}-${content.title}`} className="grid gap-4 rounded-lg border border-border bg-card p-5 md:grid-cols-[96px_1fr]">
            <span className="font-heading text-3xl text-primary">{content.module}</span>
            <div><h3 className="font-heading text-2xl text-card-foreground">{content.title}</h3><p className="mt-2 text-muted-foreground">{content.description}</p></div>
          </article>
        ))}
      </div>
    </div>
  </section>
);
