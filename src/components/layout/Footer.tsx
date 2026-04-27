import { Link } from "react-router-dom";
import { siteConfig } from "@/config/site";

export const Footer = () => (
  <footer className="border-t border-border bg-secondary/30">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:grid-cols-3 lg:px-8">
      <div>
        <img src={siteConfig.brandAssets.wordmarkSvg} alt="Sann Codex wordmark" className="h-10 w-auto" />
        <p className="mt-4 max-w-sm text-sm text-muted-foreground">{siteConfig.brandTagline}</p>
        <a className="mt-4 block text-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>
      </div>
      <div>
        <h2 className="font-heading text-xl text-foreground">Catalog</h2>
        <nav className="mt-4 grid gap-3 text-sm text-muted-foreground">
          <Link to="/titles/stop-getting-burned">Stop Getting Burned</Link>
          <Link to="/series/wrench-and-ledger">Wrench & Ledger Series</Link>
          <Link to="/bundles/wrench-and-ledger-bundle">Bundle</Link>
        </nav>
      </div>
      <div>
        <h2 className="font-heading text-xl text-foreground">Legal</h2>
        <nav className="mt-4 grid gap-3 text-sm text-muted-foreground">
          <Link to="/about">About</Link>
          <Link to="/privacy">Privacy</Link>
          <Link to="/terms">Terms</Link>
          <Link to="/refund">Refund</Link>
          <Link to="/license">License</Link>
        </nav>
      </div>
    </div>
  </footer>
);
