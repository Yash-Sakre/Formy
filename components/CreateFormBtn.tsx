"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "./ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "./ui/input";
import { useForm } from "react-hook-form";
import { Textarea } from "./ui/textarea";
import { ImSpinner2 } from "react-icons/im";
import { toast } from "@/hooks/use-toast";
import { formDataSchemaType, formDataSchema } from "@/schemas/form";
import { CreateForm } from "@/actions/form";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  FilePlus2,
  LayoutTemplate,
  Sparkles,
  WandSparkles,
} from "lucide-react";

function CreateFormBtn() {
  const router = useRouter();

  const form = useForm<formDataSchemaType>({
    resolver: zodResolver(formDataSchema),
  });

  async function onSubmit(values: formDataSchemaType) {
    try {
      const formId = await CreateForm(values);
      toast({
        title: "Form Created",
        description: "Your form has been created successfully",
      });
      router.push(`/builder/${formId}`);
    } catch {
      toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      });
    }
  }
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="group relative h-full min-h-[280px] overflow-hidden whitespace-normal rounded-[30px] border border-dashed border-fuchsia-400/30 bg-white/[0.03] p-0 text-left shadow-[0_25px_80px_-45px_rgba(0,0,0,0.95)] transition-all duration-300 hover:-translate-y-1 hover:border-fuchsia-300/50 hover:bg-white/[0.05]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(192,132,252,0.24),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.16),transparent_32%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
          <div className="relative flex h-full flex-col justify-between p-7 sm:p-8">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-white/60">
                <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                New
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/30 text-white/80 transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
                <FilePlus2 className="h-6 w-6" />
              </span>
            </div>
            <div className="space-y-3">
              <h3 className="text-3xl font-semibold tracking-tight text-white">
                Create a new form
              </h3>
              <p className="max-w-sm text-sm leading-6 text-white/60">
                Start from a clean canvas and design a polished form experience
                in minutes.
              </p>
            </div>
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/35 px-4 py-3 text-sm font-medium text-white/80">
              <span>Launch builder</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl overflow-hidden rounded-[32px] border-white/10 bg-[#08080c] p-0">
        <div className="grid lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="relative hidden overflow-hidden border-r border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(192,132,252,0.24),transparent_42%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.14),transparent_28%)] p-8 lg:flex lg:flex-col lg:justify-between">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                New project
              </span>
              <div className="space-y-3">
                <h3 className="text-3xl font-semibold tracking-tight text-white">
                  Start clean, build fast.
                </h3>
                <p className="text-sm leading-6 text-white/60">
                  Name your form, add a short description, and move straight into
                  the builder.
                </p>
              </div>
            </div>
            <div className="space-y-3 rounded-[26px] border border-white/10 bg-black/25 p-5">
              <div className="flex items-center gap-3 text-white/80">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                  <LayoutTemplate className="h-5 w-5 text-cyan-200" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Builder ready</p>
                  <p className="text-xs text-white/50">
                    You can add fields and configure properties next.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <DialogHeader className="space-y-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-white/60 lg:hidden">
                <WandSparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                Create form
              </div>
              <DialogTitle className="text-3xl font-semibold tracking-tight text-white">
                Create a form
              </DialogTitle>
              <DialogDescription className="max-w-xl text-sm leading-6 text-white/55">
                Give your form a strong name and a short description so it stays
                easy to recognize in the dashboard.
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form
                id="create-form"
                onSubmit={form.handleSubmit(onSubmit)}
                className="mt-8 space-y-5"
              >
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-white/80">
                        Name*
                      </FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          value={field.value || ""}
                          className="h-12 rounded-2xl border-white/10 bg-white/[0.04] px-4 text-white placeholder:text-white/30 focus-visible:ring-fuchsia-400/60"
                          placeholder="Customer feedback survey"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-sm font-medium text-white/80">
                        Description
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          value={field.value || ""}
                          className="min-h-[132px] rounded-[22px] border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/30 focus-visible:ring-fuchsia-400/60"
                          placeholder="Collect product impressions, ratings, and follow-up notes from customers."
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </form>
            </Form>
            <DialogFooter className="mt-8 gap-3 border-t border-white/10 pt-6 sm:justify-between">
              <p className="text-sm text-white/45">
                You can refine fields, spacing, and styling in the builder.
              </p>
              <Button
                type="submit"
                form="create-form"
                disabled={form.formState.isSubmitting}
                className="h-11 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 px-6 font-semibold text-white shadow-[0_18px_40px_-24px_rgba(168,85,247,0.95)] hover:from-fuchsia-400 hover:to-cyan-300"
              >
                {!form.formState.isSubmitting && <span>Create form</span>}
                {form.formState.isSubmitting && (
                  <ImSpinner2 className="animate-spin" />
                )}
              </Button>
            </DialogFooter>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default CreateFormBtn;
