import { Button } from "@/components/ui/button";
import { useCookieConsent } from "@/hooks/useCookieConsent";

export const CookieConsent = () => {
  const { consent, accept, decline } = useCookieConsent();
  if (consent !== "unset") return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-3xl rounded-lg border border-border bg-card/95 p-4 shadow-codex backdrop-blur md:left-auto md:max-w-md">
      <p className="text-sm text-card-foreground">Sann Codex uses analytics cookies only after consent to measure catalog performance and checkout starts.</p>
      <div className="mt-4 flex flex-col gap-2 sm:flex-row">
        <Button onClick={accept}>Allow analytics</Button>
        <Button variant="outline" onClick={decline}>Decline</Button>
      </div>
    </div>
  );
};
