import { Link } from "react-router-dom";
import { siteConfig } from "@/config/site";
import { MobileNav } from "./MobileNav";

const navLinks = [
  { label: "Catalog", to: "/#catalog" },
  { label: "Wrench & Ledger", to: "/series/wrench-and-ledger" },
  { label: "About", to: "/about" },
  { label: "Download", to: "/download" },
] as const;

export const Header = () => (
  <header className="sticky top-0 z-40 border-b border-border bg-background/88 backdrop-blur-xl">
    <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
      <Link to="/" className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
        <img src={siteConfig.brandAssets.monogramSvg} alt="Sann Codex monogram" className="h-9 w-9" />
        <span className="font-heading text-2xl text-foreground">{siteConfig.brandName}</span>
      </Link>
      <nav className="hidden items-center gap-8 md:flex">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
            {link.label}
          </Link>
        ))}
      </nav>
      <MobileNav />
    </div>
  </header>
);
