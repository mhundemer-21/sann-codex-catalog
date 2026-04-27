import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const FinalCtaSection = ({ buttonLabel = "Browse the catalog", to = "/#catalog" }: { buttonLabel?: string; to?: string }) => (
  <section className="px-5 py-20 lg:px-8">
    <div className="mx-auto max-w-7xl rounded-lg border border-primary/40 bg-accent p-8 shadow-codex md:p-12">
      <h2 className="font-heading text-5xl text-accent-foreground">Buy once. Run it forever.</h2>
      <p className="mt-4 max-w-2xl text-muted-foreground">Every Sann Codex title is a one-time purchase. 30-day money-back guarantee.</p>
      <Button asChild className="mt-8" size="lg"><Link to={to}>{buttonLabel}</Link></Button>
    </div>
  </section>
);
