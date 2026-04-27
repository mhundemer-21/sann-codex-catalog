import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { SeoHead } from "@/components/seo/SeoHead";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { ReissueDownloadForm } from "@/components/forms/ReissueDownloadForm";
import { useDownload } from "@/hooks/useDownload";
import { siteConfig } from "@/config/site";

export const DownloadPage = () => {
  const [params] = useSearchParams();
  const token = params.get("token");
  const download = useDownload();
  useEffect(() => { if (token) download.mutate(token); }, [token]);
  return (
    <>
      <SeoHead config={{ title: `Downloads | ${siteConfig.brandName}`, description: "Redeem or re-issue Sann Codex download links.", canonicalPath: "/download" }} />
      <main className="px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl rounded-lg border border-border bg-card p-8 shadow-codex">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Downloads</p>
          <h1 className="mt-4 font-heading text-5xl text-card-foreground">Access your ZIP files.</h1>
          {token ? <div className="mt-8">{download.isPending ? <LoadingSpinner label="Issuing signed URL" /> : null}{download.isError ? <p className="text-destructive">{download.error.message}</p> : null}{download.isSuccess ? <Button asChild><a href={download.data.url}>Open download</a></Button> : null}</div> : <p className="mt-4 text-muted-foreground">Enter the email used at checkout. If a paid order exists, a fresh receipt and download link will be sent.</p>}
          <div className="mt-8"><ReissueDownloadForm /></div>
        </div>
      </main>
    </>
  );
};
