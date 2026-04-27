import { CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCheckout, type CheckoutSku } from "@/hooks/useCheckout";
import { useUtmParams } from "@/hooks/useUtmParams";

export const CheckoutButton = ({ sku, children, disabled = false }: { sku: CheckoutSku; children: string; disabled?: boolean }) => {
  const checkout = useCheckout();
  const utm = useUtmParams();

  return (
    <Button disabled={disabled || checkout.isPending} onClick={() => checkout.mutate({ sku, utm })} size="lg" className="w-full sm:w-auto">
      <CreditCard />
      {checkout.isPending ? "Opening checkout" : children}
    </Button>
  );
};
