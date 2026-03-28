"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  DragEndEvent,
  useDndMonitor,
  useDraggable,
  useDroppable,
} from "@dnd-kit/core";
import {
  Layers3,
  MousePointerClick,
  SquarePen,
  Trash2,
  WandSparkles,
} from "lucide-react";
import React, { ReactNode, useState } from "react";
import ElementsPropertiesForm from "./ElementsPropertiesForm";
import FormElementSidebar from "./FormElementSidebar";
import {
  ElementsType,
  FormElementInstance,
  FormElements,
} from "./FormElements";
import useDesigner from "./hooks/useDesigner";
import { idGenerator } from "@/lib/idGenerator";

function Designer() {
  const {
    elements,
    addElements,
    selectedElement,
    setSelectedElement,
    removeElements,
  } = useDesigner();

  const droppable = useDroppable({
    id: "designer-drop-area",
    data: {
      isDesignerDropArea: true,
    },
  });

  useDndMonitor({
    onDragEnd: (event: DragEndEvent) => {
      const { active, over } = event;

      const designerbtn = active.data?.current?.isDesignerBtnElement;

      const isDroppingOverDesignerDropArea =
        over?.data.current?.isDesignerDropArea;

      const droppingSidebarBtnOverDesignerDropArea =
        designerbtn && isDroppingOverDesignerDropArea;

      if (droppingSidebarBtnOverDesignerDropArea) {
        const type = active.data?.current?.type;
        const newElements =
          FormElements[type as ElementsType].construct(idGenerator());

        addElements(elements.length, newElements);
        return;
      }

      const isDroppingOverDesignerElementTopHalf =
        over?.data.current?.isTopHalfDesignerElement;
      const isDroppingOverDesignerElementBottomHalf =
        over?.data.current?.isBottomHalfDesignerElement;

      const isDroppingOverDesignerElement =
        isDroppingOverDesignerElementTopHalf ||
        isDroppingOverDesignerElementBottomHalf;

      const droppingSidebarBtnOverDesignerElement =
        designerbtn && isDroppingOverDesignerElement;

      if (droppingSidebarBtnOverDesignerElement) {
        const type = active.data?.current?.type;
        const newElements =
          FormElements[type as ElementsType].construct(idGenerator());

        const overId = over?.data?.current?.elementId;
        const overElementIndex = elements.findIndex((el) => el.id === overId);

        if (overElementIndex === -1) {
          throw new Error("element not found");
        }

        let indexForNewElement = overElementIndex;

        if (isDroppingOverDesignerElementBottomHalf) {
          indexForNewElement = overElementIndex + 1;
        }

        addElements(indexForNewElement, newElements);
        return;
      }

      const isDraggingDesignerElement = active.data?.current?.isDesignerElement;

      const draggingDesignerElementOverAnotherDesignerElement =
        isDraggingDesignerElement && isDroppingOverDesignerElement;

      if (draggingDesignerElementOverAnotherDesignerElement) {
        const activeId = active.data?.current?.elementId;
        const overId = over?.data?.current?.elementId;

        const activeElementIndex = elements.findIndex(
          (el) => el.id === activeId,
        );
        const overElementIndex = elements.findIndex((el) => el.id === overId);

        if (activeElementIndex === -1 || overElementIndex === -1) {
          throw new Error("element not found");
        }

        const activeElement = { ...elements[activeElementIndex] };
        removeElements(activeId);

        let newIndex = overElementIndex;
        if (isDroppingOverDesignerElementBottomHalf) {
          newIndex = overElementIndex + 1;
        }

        addElements(newIndex, activeElement);
      }
    },
  });

  return (
    <div className="grid h-full min-h-0 w-full gap-4 xl:grid-cols-[20%_minmax(0,50%)_30%]">
      <BuilderPanel
        icon={<SquarePen className="h-4 w-4 text-fuchsia-200" />}
        title="Element properties"
        description={
          selectedElement
            ? "Fine-tune the selected field from this control panel."
            : "Select an element on the canvas to edit."
        }
      >
        {selectedElement ? (
          <ElementsPropertiesForm />
        ) : (
          <PropertiesEmptyState />
        )}
      </BuilderPanel>

      <section className="order-first flex min-h-0 flex-col overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] shadow-[0_30px_90px_-60px_rgba(0,0,0,0.95)] xl:order-none">
        <div className="shrink-0 border-b border-white/10 px-5 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-white">Canvas</p>
              <p className="text-sm text-white/50">
                Build in the center, scroll freely, and reorder elements as you
                go.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-white/55">
              <Layers3 className="h-3.5 w-3.5 text-cyan-200" />
              {elements.length} elements
            </div>
          </div>
        </div>
        <div
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden bg-[radial-gradient(circle_at_top,rgba(192,132,252,0.08),transparent_28%)] p-3 sm:p-5"
          onClick={() => {
            if (selectedElement) {
              setSelectedElement(null);
            }
          }}
        >
          <div className="min-h-[max(100%,45rem)] rounded-[28px] ">
            <div
              ref={droppable.setNodeRef}
              className={cn(
                "mx-auto flex min-h-full flex-col rounded-[28px]  bg-[#05060a]  shadow-[0_30px_120px_-80px_rgba(255,255,255,0.18)] sm:p-8",
                droppable.isOver &&
                  "ring-2 ring-fuchsia-400/80 ring-offset-4 ring-offset-transparent",
              )}
            >
              {!droppable.isOver && elements.length === 0 && (
                <div className="flex flex-1 flex-col items-center justify-center gap-4 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-dashed border-fuchsia-400/40 bg-fuchsia-400/10">
                    <WandSparkles className="h-7 w-7 text-fuchsia-200" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-3xl font-semibold tracking-tight text-white">
                      Drop your first field here
                    </p>
                    <p className="max-w-md text-sm leading-6 text-white/50">
                      Use the element library on the right, then tune the
                      selected field from the properties panel on the left.
                    </p>
                  </div>
                </div>
              )}

              {droppable.isOver && elements.length === 0 && (
                <div className="flex flex-1 items-center justify-center">
                  <div className="w-full rounded-[24px] border border-dashed border-fuchsia-300/50 bg-fuchsia-400/10 p-8 text-center text-sm font-medium uppercase tracking-[0.24em] text-fuchsia-100">
                    Release to add element
                  </div>
                </div>
              )}

              {elements.length > 0 && (
                <div className="flex flex-col gap-3 pb-2 text-foreground">
                  {elements.map((element) => (
                    <DesginerElementWrapper
                      key={element.id}
                      element={element}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <BuilderPanel
        icon={<MousePointerClick className="h-4 w-4 text-cyan-200" />}
        title="Element library"
        description="Drag fields from here into the center canvas."
      >
        <FormElementSidebar />
      </BuilderPanel>
    </div>
  );
}

function DesginerElementWrapper({ element }: { element: FormElementInstance }) {
  const [mouseIsOver, setMouseIsOver] = useState<boolean>(false);
  const { removeElements, setSelectedElement, selectedElement } = useDesigner();

  const DesignerElement = FormElements[element.type].designerComponent;
  const isSelected = selectedElement?.id === element.id;

  const topHalf = useDroppable({
    id: element.id + "-top",
    data: {
      type: element.type,
      elementId: element.id,
      isTopHalfDesignerElement: true,
    },
  });

  const bottomHalf = useDroppable({
    id: element.id + "-bottom",
    data: {
      type: element.type,
      elementId: element.id,
      isBottomHalfDesignerElement: true,
    },
  });

  const draggable = useDraggable({
    id: element.id + "-drag-handler",
    data: {
      type: element.type,
      elementId: element.id,
      isDesignerElement: true,
    },
  });

  if (draggable.isDragging) {
    return null;
  }

  return (
    <div
      ref={draggable.setNodeRef}
      className={cn(
        "group relative flex min-h-[132px] flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.045),rgba(255,255,255,0.018))] p-4 transition-all duration-200 hover:cursor-pointer hover:border-fuchsia-300/30 hover:shadow-[0_30px_80px_-55px_rgba(192,132,252,0.6)]",
        isSelected &&
          "border-fuchsia-300/45 bg-[linear-gradient(180deg,rgba(192,132,252,0.11),rgba(255,255,255,0.025))] shadow-[0_30px_90px_-60px_rgba(192,132,252,0.7)]",
      )}
      onMouseEnter={() => setMouseIsOver(true)}
      onMouseLeave={() => setMouseIsOver(false)}
      onClick={(e) => {
        e.stopPropagation();
        setSelectedElement(element);
      }}
      {...draggable.listeners}
      {...draggable.attributes}
    >
      <div className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-fuchsia-300/60 to-cyan-300/10" />
      <div className="pointer-events-none absolute right-0 top-0 h-28 w-28 rounded-full bg-fuchsia-400/8 blur-3xl transition-opacity duration-200 group-hover:opacity-100" />
      <div
        ref={topHalf.setNodeRef}
        className="absolute left-0 top-0 h-1/2 w-full rounded-t-[24px]"
      />
      <div
        ref={bottomHalf.setNodeRef}
        className="absolute bottom-0 left-0 h-1/2 w-full rounded-b-[24px]"
      />

      {topHalf.isOver && (
        <div className="absolute inset-x-4 top-0 h-1 rounded-full bg-fuchsia-300" />
      )}

      {(mouseIsOver || isSelected) && (
        <>
          <div className="absolute right-4 top-4 z-10 flex items-center gap-2">
            <span className="rounded-full border border-cyan-300/15 bg-black/55 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-100/75 backdrop-blur">
              Drag to move
            </span>
            <Button
              size="icon"
              className="h-9 w-9 rounded-full border border-red-300/20 bg-red-400/12 text-red-100 shadow-none backdrop-blur hover:bg-red-400/20"
              onClick={(e) => {
                e.stopPropagation();
                removeElements(element.id);
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
          <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-white/50 backdrop-blur">
            Click for properties
          </div>
        </>
      )}

      <div
        className={cn(
          "pointer-events-none flex min-h-[110px] items-stretch rounded-[22px] transition-opacity",
          mouseIsOver && "opacity-60",
        )}
      >
        <DesignerElement elementInstance={element} />
      </div>

      {bottomHalf.isOver && (
        <div className="absolute inset-x-4 bottom-0 h-1 rounded-full bg-fuchsia-300" />
      )}
    </div>
  );
}

function BuilderPanel({
  icon,
  title,
  description,
  children,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <aside className="flex min-h-0 flex-col overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.03] shadow-[0_30px_90px_-60px_rgba(0,0,0,0.95)]">
      <div className="border-b border-white/10 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
            {icon}
          </div>
          <div>
            <p className="font-medium text-white">{title}</p>
            <p className="text-sm text-white/50">{description}</p>
          </div>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-4">
        {children}
      </div>
    </aside>
  );
}

function PropertiesEmptyState() {
  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/55">
          <SquarePen className="h-3.5 w-3.5 text-fuchsia-200" />
          Inspector
        </div>
        <h3 className="text-2xl font-semibold tracking-tight text-white">
          Nothing selected yet
        </h3>
        <p className="text-sm leading-6 text-white/55">
          Click any field on the canvas to edit its content, labels, required
          state, or validation settings from here.
        </p>
      </div>

      <div className="space-y-3 rounded-[24px] border border-white/10 bg-black/20 p-4">
        <p className="text-xs uppercase tracking-[0.18em] text-white/40">
          Quick tips
        </p>
        <div className="space-y-2 text-sm text-white/60">
          <p>1. Drag a field from the right panel into the canvas.</p>
          <p>2. Click the dropped field to open its properties here.</p>
          <p>3. Drag existing fields to reorder your layout.</p>
        </div>
      </div>
    </div>
  );
}

export default Designer;
