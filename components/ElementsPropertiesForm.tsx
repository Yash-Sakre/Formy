import React from "react";
import useDesigner from "./hooks/useDesigner";
import { FormElements } from "./FormElements";
import { Button } from "@/components/ui/button";
import { Settings2, X } from "lucide-react";

function ElementsPropertiesForm() {
  const { selectedElement, setSelectedElement } = useDesigner();
  if (!selectedElement) return null;

  const PropertiesForm = FormElements[selectedElement.type].propertiesComponent;
  const { label, icon: Icon } = FormElements[selectedElement.type].designerBtn;

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex items-start justify-between gap-4 rounded-[24px] border border-white/10 bg-black/20 p-4">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] shrink-0">
            <Icon className="h-5 w-5 text-fuchsia-200 shrink-0" />
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">
              Selected field
            </p>
            <p className="text-lg font-semibold text-white">{label}</p>
            <p className="text-sm text-white/50">
              Update the settings for this element here.
            </p>
          </div>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="rounded-full border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08] shrink-0"
          onClick={() => setSelectedElement(null)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/55">
        <Settings2 className="h-3.5 w-3.5 text-cyan-200" />
        Property controls
      </div>
      <PropertiesForm elementInstance={selectedElement} />
    </div>
  );
}

export default ElementsPropertiesForm;
