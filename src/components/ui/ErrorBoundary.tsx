import { Component, type ErrorInfo, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type ErrorBoundaryProps = { children: ReactNode };
type ErrorBoundaryState = { hasError: boolean };

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Sann Codex render failure", { error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-background px-6 py-24 text-foreground">
          <div className="mx-auto max-w-2xl rounded-lg border border-border bg-card p-8 shadow-codex">
            <p className="text-sm uppercase tracking-[0.28em] text-primary">System notice</p>
            <h1 className="mt-4 font-heading text-4xl text-foreground">This page failed to load cleanly.</h1>
            <p className="mt-4 text-muted-foreground">Refresh the page. If it repeats, contact support with the page URL.</p>
            <Button asChild className="mt-8">
              <Link to="/">Return home</Link>
            </Button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
