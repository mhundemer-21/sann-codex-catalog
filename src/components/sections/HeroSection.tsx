import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 35 });

  return (
    <section
      className="relative overflow-hidden border-b border-border bg-background"
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        setSpotlight({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 });
      }}
    >
      <div className="pointer-events-none absolute inset-0 opacity-60 motion-safe:transition-[background] motion-safe:duration-300" style={{ background: `radial-gradient(circle at ${spotlight.x}% ${spotlight.y}%, hsl(var(--primary) / 0.18), transparent 34%)` }} aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.28)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.28)_1px,transparent_1px)] bg-[size:48px_48px] opacity-30" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl content-center gap-12 px-5 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.38em] text-primary">SANN CODEX</p>
          <h1 className="mt-6 font-heading text-6xl leading-[0.92] text-foreground md:text-8xl">Operator playbooks for residential service businesses.</h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">Field-tested operating systems, written by working operators, priced as a one-time purchase. No subscriptions. No upsells. No mastermind funnels.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg"><a href="#catalog">Browse the catalog <ArrowRight /></a></Button>
            <Button asChild size="lg" variant="outline"><Link to="/about">About the publisher</Link></Button>
          </div>
        </div>
        <div className="relative hidden items-end lg:flex">
          <div className="w-full rounded-lg border border-border bg-card p-6 shadow-codex">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">Operating doctrine</p>
            <div className="mt-6 grid gap-4">
              {["Launch under constraint", "Price with margin first", "Recruit subs before demand breaks", "Run the daily machine", "Scale what repeats"].map((item, index) => (
                <div key={item} className="flex items-center gap-4 rounded-md border border-border bg-secondary/50 p-4">
                  <span className="font-heading text-2xl text-primary">0{index + 1}</span>
                  <span className="text-sm text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
