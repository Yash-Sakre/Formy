import React, { useTransition } from "react";
import { Button } from "./ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { FaIcons } from "react-icons/fa6";
import { toast } from "@/hooks/use-toast";
import { PublishForm } from "@/actions/form";
import { useRouter } from "next/navigation";
import { Rocket, Sparkles } from "lucide-react";

function PublishFormBtn({ id }: { id: number }) {
  const [loading, startTransition] = useTransition();
  const router = useRouter();

  const publishForm = async () => {
    try {
      await PublishForm(id);
      toast({
        title: "Form Published",
        description: "Your form has been published successfully",
      });
      router.refresh();
    } catch {
      toast({
        title: "Error",
        description: "Failed to publish form",
        variant: "destructive",
      });
    }
  };
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="h-11 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 px-5 font-semibold text-white shadow-[0_18px_40px_-24px_rgba(168,85,247,0.95)] hover:from-fuchsia-400 hover:to-cyan-300 flex gap-2"
        >
          <Rocket className="h-4 w-4" />
          Publish
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="max-w-xl rounded-[28px] border-white/10 bg-[#08080c]">
        <AlertDialogHeader className="space-y-4">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
            <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
            Ready to launch
          </div>
          <AlertDialogTitle className="text-2xl font-semibold tracking-tight text-white">
            Publish this form?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm leading-6 text-white/55">
            After publishing, this form becomes public and can start accepting
            submissions. Editing will be locked to protect the live experience.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-3">
          <AlertDialogCancel className="h-11 rounded-2xl border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08] hover:text-white">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={loading}
            className="h-11 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 font-semibold text-white hover:from-fuchsia-400 hover:to-cyan-300"
            onClick={(e) => {
              e.preventDefault();
              startTransition(publishForm);
            }}
          >
            Publish now
            {loading && <FaIcons className="animate-spin" />}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default PublishFormBtn;
