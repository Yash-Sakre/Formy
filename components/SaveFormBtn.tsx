import React, { useTransition } from "react";
import { Button } from "./ui/button";
import useDesigner from "./hooks/useDesigner";
import { UpdateFormContent } from "@/actions/form";
import { toast } from "@/hooks/use-toast";
import { ImSpinner } from "react-icons/im";
import { Save } from "lucide-react";

function SaveFormBtn({ id }: { id: number }) {
  const { elements } = useDesigner();
  const [loading, startTransition] = useTransition();

  const updateFormContent = async () => {
    try {
      const JsonElement = JSON.stringify(elements);
      await UpdateFormContent(id, JsonElement);
      toast({
        title: "Form Saved",
        description: "Your form has been saved successfully",
      });
    } catch {
      toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      });
    }
  };

  return (
    <Button
      variant="ghost"
      disabled={loading}
      className="h-11 rounded-2xl border border-white/10 bg-white/[0.04] px-5 text-white hover:bg-white/[0.08] flex gap-2"
      onClick={() => startTransition(updateFormContent)}
    >
      <Save className="h-4 w-4" />
      Save
      {loading && <ImSpinner className="animate-spin" />}
    </Button>
  );
}

export default SaveFormBtn;
