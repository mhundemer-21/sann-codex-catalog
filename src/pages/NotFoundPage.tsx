import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/seo/SeoHead";
import { siteConfig } from "@/config/site";

export const NotFoundPage = () => (
  <>
    <SeoHead config={{ title: `Not found | ${siteConfig.brandName}`, description: "The requested Sann Codex page could not be found.", canonicalPath: "/404" }} />
    <main className="grid min-h-[70vh] place-items-center px-5 py-20">
      <div className="max-w-xl rounded-lg border border-border bg-card p-8 text-center shadow-codex">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">404</p>
        <h1 className="mt-4 font-heading text-5xl text-card-foreground">This page is not in the codex.</h1>
        <p className="mt-4 text-muted-foreground">Return to the catalog and choose a current title.</p>
        <Button asChild className="mt-8"><Link to="/">Return home</Link></Button>
      </div>
    </main>
  </>
);
