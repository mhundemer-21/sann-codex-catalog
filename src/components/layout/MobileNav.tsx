import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { label: "Catalog", to: "/#catalog" },
  { label: "Wrench & Ledger", to: "/series/wrench-and-ledger" },
  { label: "About", to: "/about" },
  { label: "Download", to: "/download" },
] as const;

export const MobileNav = () => (
  <Sheet>
    <SheetTrigger asChild>
      <Button variant="outline" size="icon" className="md:hidden" aria-label="Open navigation">
        <Menu />
      </Button>
    </SheetTrigger>
    <SheetContent className="border-border bg-background text-foreground">
      <nav className="mt-12 grid gap-4">
        {navLinks.map((link) => (
          <Link key={link.to} className="rounded-md px-3 py-2 text-lg text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" to={link.to}>
            {link.label}
          </Link>
        ))}
      </nav>
    </SheetContent>
  </Sheet>
);
