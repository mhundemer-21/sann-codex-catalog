import { allTitles, standaloneTitles } from "@/lib/catalog";
import { TitleCard } from "@/components/catalog/TitleCard";

export const TitlesGridSection = ({ mode = "all" }: { mode?: "all" | "standalone" }) => {
  const titles = mode === "standalone" ? standaloneTitles : allTitles;
  return (
    <section id="catalog" className="px-5 py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Catalog</p>
          <h2 className="mt-3 font-heading text-5xl text-foreground">Titles for operators who need working files, not theory.</h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {titles.map((title) => <TitleCard key={title.slug} title={title} />)}
        </div>
      </div>
    </section>
  );
};
