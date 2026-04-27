export const LoadingSpinner = ({ label = "Loading" }: { label?: string }) => (
  <div className="inline-flex items-center gap-3 text-sm text-muted-foreground" role="status" aria-live="polite">
    <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary border-t-transparent" aria-hidden="true" />
    <span>{label}</span>
  </div>
);
