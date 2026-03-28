import React from "react";
import { Button } from "./ui/button";
import useDesigner from "./hooks/useDesigner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { FormElements } from "./FormElements";
import { Eye, LayoutPanelTop, Layers3, Sparkles } from "lucide-react";

function PreviewDialogBtn() {
  const { elements } = useDesigner();
  const hasElements = elements.length > 0;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          className="h-11 rounded-2xl border border-white/10 bg-white/[0.04] px-5 text-white hover:bg-white/[0.08] flex gap-2"
        >
          <Eye className="h-4 w-4" />
          Preview
        </Button>
      </DialogTrigger>
      <DialogContent className="h-[92vh] max-w-6xl overflow-hidden rounded-[32px] border-white/10 bg-[#06070b] p-0">
        <div className="grid h-full min-h-0 lg:grid-cols-[280px_minmax(0,1fr)]">
          <div className="min-h-0 border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(192,132,252,0.18),transparent_36%),radial-gradient(circle_at_bottom_right,rgba(34,211,238,0.12),transparent_24%)] p-6 lg:border-b-0 lg:border-r">
            <DialogHeader className="space-y-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
                <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                Live preview
              </div>
              <DialogTitle className="text-3xl font-semibold tracking-tight text-white">
                Preview your form
              </DialogTitle>
              <DialogDescription className="text-sm leading-6 text-white/55">
                This is the reading experience your users will see before they
                submit a response.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-8 space-y-3">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Elements
                </p>
                <p className="mt-2 flex items-center gap-2 font-medium text-white">
                  <Layers3 className="h-4 w-4 text-cyan-200" />
                  {elements.length} on the page
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                  Surface
                </p>
                <p className="mt-2 flex items-center gap-2 font-medium text-white">
                  <LayoutPanelTop className="h-4 w-4 text-fuchsia-200" />
                  Desktop preview frame
                </p>
              </div>
            </div>
          </div>
          <div className="flex min-h-0 flex-col bg-[url(/paper.svg)] bg-[length:18px_18px] p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between rounded-2xl">
              <div>
                <p className="text-sm font-medium text-white">
                  Interactive canvas
                </p>
                <p className="text-xs text-white/45">
                  Scroll to review the full form.
                </p>
              </div>
              <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs uppercase tracking-[0.18em] text-white/50">
                Preview mode
              </div>
            </div>
            <div className="min-h-0 flex-1 overflow-hidden">
              <div className="mx-auto flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#05060a] shadow-[0_30px_120px_-80px_rgba(255,255,255,0.18)]">
                <div className="border-b border-white/10 px-6 py-4">
                  <p className="text-lg font-semibold text-white">
                    Form preview
                  </p>
                  <p className="text-sm text-white/45">
                    This is how the published page will be rendered.
                  </p>
                </div>
                <div className="min-h-0 flex-1 overflow-y-auto p-6 sm:p-8">
                  {hasElements ? (
                    <div className="flex flex-col gap-5">
                      {elements.map((element) => {
                        const FormComponent =
                          FormElements[element.type].formComponent;

                        return (
                          <FormComponent
                            key={element.id}
                            elementInstance={element}
                          />
                        );
                      })}
                    </div>
                  ) : (
                    <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-dashed border-fuchsia-400/40 bg-fuchsia-400/10">
                        <Eye className="h-7 w-7 text-fuchsia-200" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-2xl font-semibold text-white">
                          Nothing to preview yet
                        </p>
                        <p className="max-w-md text-sm leading-6 text-white/50">
                          Add a few fields in the builder first and they will
                          show up here automatically.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default PreviewDialogBtn;
