import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useReissueDownload } from "@/hooks/useReissueDownload";

const reissueSchema = z.object({ email: z.string().trim().email("Enter the checkout email address.").max(255) });
type ReissueFormValues = z.infer<typeof reissueSchema>;

export const ReissueDownloadForm = () => {
  const form = useForm<ReissueFormValues>({ resolver: zodResolver(reissueSchema), defaultValues: { email: "" } });
  const reissue = useReissueDownload();

  const onSubmit = (values: ReissueFormValues) => {
    reissue.mutate(values.email, {
      onSuccess: () => {
        toast.success("If that email has a paid order, a fresh download link is on the way.");
        form.reset();
      },
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="rounded-lg border border-border bg-card p-6 shadow-plate">
      <label htmlFor="download-email" className="text-sm font-semibold text-card-foreground">Checkout email</label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <Input id="download-email" type="email" placeholder="buyer@example.com" {...form.register("email")} aria-invalid={Boolean(form.formState.errors.email)} />
        <Button type="submit" disabled={reissue.isPending}>{reissue.isPending ? "Sending" : "Re-issue link"}</Button>
      </div>
      {form.formState.errors.email ? <p className="mt-2 text-sm text-destructive">{form.formState.errors.email.message}</p> : null}
    </form>
  );
};
