import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNotifyMe } from "@/hooks/useNotifyMe";
import { useUtmParams } from "@/hooks/useUtmParams";

const notifySchema = z.object({ email: z.string().trim().email("Enter the email address that should receive the launch notice.").max(255) });
type NotifyFormValues = z.infer<typeof notifySchema>;

export const NotifyMeForm = ({ titleSlug }: { titleSlug: string }) => {
  const form = useForm<NotifyFormValues>({ resolver: zodResolver(notifySchema), defaultValues: { email: "" } });
  const notifyMe = useNotifyMe();
  const utm = useUtmParams();

  const onSubmit = (values: NotifyFormValues) => {
    notifyMe.mutate({ titleSlug, email: values.email, utm }, {
      onSuccess: () => {
        toast.success("You are on the launch list.");
        form.reset();
      },
      onError: (error) => toast.error(error.message),
    });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="rounded-lg border border-primary/45 bg-card p-5 shadow-plate">
      <label htmlFor={`notify-${titleSlug}`} className="text-sm font-semibold text-card-foreground">Get the release notice</label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <Input id={`notify-${titleSlug}`} type="email" placeholder="operator@example.com" {...form.register("email")} aria-invalid={Boolean(form.formState.errors.email)} />
        <Button type="submit" disabled={notifyMe.isPending}>{notifyMe.isPending ? "Saving" : "Notify me"}</Button>
      </div>
      {form.formState.errors.email ? <p className="mt-2 text-sm text-destructive">{form.formState.errors.email.message}</p> : null}
    </form>
  );
};
