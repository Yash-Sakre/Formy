import React from "react";
import { FormElement } from "./FormElements";
import { Button } from "./ui/button";
import { useDraggable } from "@dnd-kit/core";
import { cn } from "@/lib/utils";
import { MoveRight } from "lucide-react";

function SidebarBtnElement({ formElement }: { formElement: FormElement }) {
  const { label, icon: Icon } = formElement.designerBtn;
  const draggable = useDraggable({
    id: `designer-btn-${formElement.type}`,
    data: {
      type: formElement.type,
      isDesignerBtnElement: true,
    },
  });

  return (
    <Button
      ref={draggable.setNodeRef}
      variant="ghost"
      className={cn(
        "group h-[132px] w-full cursor-grab whitespace-normal rounded-[24px] border border-white/10 bg-white/[0.03] p-4 text-left shadow-none transition-all duration-200 hover:-translate-y-0.5 hover:border-fuchsia-300/35 hover:bg-white/[0.06]",
        draggable.isDragging && "border-fuchsia-300/60 bg-fuchsia-400/[0.08] ring-2 ring-fuchsia-400/50"
      )}
      {...draggable.attributes}
      {...draggable.listeners}
    >
      <div className="flex h-full w-full flex-col justify-between">
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/25">
            <Icon className="h-6 w-6 cursor-grab text-fuchsia-200" />
          </div>
          <MoveRight className="h-4 w-4 text-white/25 transition-transform duration-200 group-hover:translate-x-0.5" />
        </div>
        <div className="space-y-1">
          <p className="text-base font-medium text-white">{label}</p>
          <p className="text-xs leading-5 text-white/45">
            Drag into the canvas
          </p>
        </div>
      </div>
    </Button>
  );
}

export function SidebarBtnElementOverlay({
  formElement,
}: {
  formElement: FormElement;
}) {
  const { label, icon: Icon } = formElement.designerBtn;
  

  return (
    <Button
      variant="ghost"
      className="h-[132px] w-[240px] cursor-grab whitespace-normal rounded-[24px] border border-white/10 bg-[#0d0d14] p-4 text-left shadow-[0_25px_70px_-40px_rgba(0,0,0,0.95)]"
    >
      <div className="flex h-full w-full flex-col justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-black/25">
          <Icon className="h-6 w-6 cursor-grab text-fuchsia-200" />
        </div>
        <div className="space-y-1">
          <p className="text-base font-medium text-white">{label}</p>
          <p className="text-xs text-white/45">Drag into the canvas</p>
        </div>
      </div>
    </Button>
  );
}

export default SidebarBtnElement;
