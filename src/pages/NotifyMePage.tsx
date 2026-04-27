import { useParams } from "react-router-dom";
import { SeoHead } from "@/components/seo/SeoHead";
import { NotifyMeForm } from "@/components/forms/NotifyMeForm";
import { getTitleBySlug } from "@/lib/catalog";
import { siteConfig } from "@/config/site";
import { NotFoundPage } from "./NotFoundPage";

export const NotifyMePage = () => {
  const { titleSlug } = useParams();
  const title = getTitleBySlug(titleSlug);
  if (!title) return <NotFoundPage />;
  return (
    <>
      <SeoHead config={{ title: `Notify me | ${title.title}`, description: title.shortPitch, canonicalPath: `/notify/${title.slug}`, imagePath: title.coverImagePath }} />
      <main className="px-5 py-20 lg:px-8">
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <img src={title.coverImagePath} alt={`${title.title} cover`} className="aspect-[3/4] rounded-lg border border-border object-cover shadow-codex" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">{siteConfig.brandName}</p>
            <h1 className="mt-4 font-heading text-6xl text-foreground">{title.title}</h1>
            <p className="mt-4 text-muted-foreground">{title.longDescription}</p>
            <div className="mt-8"><NotifyMeForm titleSlug={title.slug} /></div>
          </div>
        </div>
      </main>
    </>
  );
};
