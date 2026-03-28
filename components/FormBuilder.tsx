"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import {
  DndContext,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { Form } from "@prisma/client";
import Confetti from "react-confetti";
import { ArrowLeft, ArrowRight, CheckCircle2, Copy } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { ImSpinner2 } from "react-icons/im";
import Designer from "./Designer";
import DragOverlayWrapper from "./DragOverlayWrapper";
import PreviewDialogBtn from "./PreviewDialogBtn";
import PublishFormBtn from "./PublishFormBtn";
import SaveFormBtn from "./SaveFormBtn";
import useDesigner from "./hooks/useDesigner";
import { Input } from "./ui/input";

function FormBuilder({ form }: { form: Form }) {
  const { setElements, setSelectedElement } = useDesigner();
  const [isReady, setIsReady] = useState<boolean>(false);

  const mouseSensor = useSensor(MouseSensor, {
    activationConstraint: {
      distance: 10,
    },
  });

  const touchSensor = useSensor(TouchSensor, {
    activationConstraint: {
      delay: 300,
      tolerance: 5,
    },
  });

  const sensors = useSensors(mouseSensor, touchSensor);

  useEffect(() => {
    setIsReady(false);

    try {
      const parsedElements = JSON.parse(form.content || "[]");
      setElements(parsedElements);
    } catch {
      setElements([]);
    }

    setSelectedElement(null);

    const readyTimeout = setTimeout(() => setIsReady(true), 250);
    return () => clearTimeout(readyTimeout);
  }, [form.content, setElements, setSelectedElement]);

  if (!isReady) {
    return (
      <div className="flex h-full min-h-0 w-full flex-col items-center justify-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl border border-white/10 bg-white/[0.04] shadow-[0_25px_70px_-45px_rgba(168,85,247,0.9)]">
          <ImSpinner2 className="h-8 w-8 animate-spin text-fuchsia-300" />
        </div>
        <div className="space-y-1 text-center">
          <p className="text-lg font-semibold text-white">Opening builder</p>
          <p className="text-sm text-white/50">
            Preparing your canvas and field workspace.
          </p>
        </div>
      </div>
    );
  }

  const shareUrl = `${window.location.origin}/submit/${form.shareURL}`;

  if (form.published) {
    return (
      <>
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
        />
        <div className="flex h-full min-h-0 w-full items-center justify-center overflow-y-auto py-6">
          <div className="w-full max-w-3xl overflow-hidden rounded-[34px] border border-white/10 bg-white/[0.03] shadow-[0_40px_120px_-70px_rgba(168,85,247,0.55)]">
            <div className="border-b border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(192,132,252,0.18),transparent_36%),radial-gradient(circle_at_right,rgba(34,211,238,0.12),transparent_24%)] p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-100 gap-2">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Published
              </div>
              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white">
                Your form is live and ready to share.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-white/60">
                Anyone with the link can open the form, submit responses, and
                start sending data back to your dashboard.
              </p>
            </div>
            <div className="space-y-6 p-8">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    Status
                  </p>
                  <p className="mt-2 font-medium text-white">
                    Accepting responses
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    Share link
                  </p>
                  <p className="mt-2 font-medium text-white">Generated</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/40">
                    Next step
                  </p>
                  <p className="mt-2 font-medium text-white">Send it out</p>
                </div>
              </div>
              <div className="rounded-[26px] border border-white/10 bg-black/20 p-5">
                <p className="text-sm font-medium text-white/70">
                  Share this form
                </p>
                <p className="mt-1 text-sm text-white/45">
                  Copy the link below and send it to your users.
                </p>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <Input
                    className="h-12 rounded-2xl border-white/10 bg-white/[0.04] text-white"
                    readOnly
                    value={shareUrl}
                  />
                  <Button
                    className="h-12 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-400 px-5 font-semibold text-white hover:from-fuchsia-400 hover:to-cyan-300 gap-2"
                    onClick={() => {
                      navigator.clipboard.writeText(shareUrl);
                      toast({
                        title: "Link Copied",
                        description:
                          "The link has been copied to your clipboard",
                      });
                    }}
                  >
                    <Copy className="h-4 w-4" />
                    Copy link
                  </Button>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 border-t border-white/10 p-6 sm:flex-row sm:justify-between">
              <Button
                variant="ghost"
                asChild
                className="h-11 rounded-2xl border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]"
              >
                <Link href="/" className="gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Back to dashboard
                </Link>
              </Button>
              <Button
                asChild
                className="h-11 rounded-2xl bg-white/[0.06] text-white hover:bg-white/[0.1]"
              >
                <Link href={`/forms/${form.id}`} className="gap-2">
                  View form details
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <DndContext sensors={sensors}>
      <main className="flex h-full w-full min-h-0 flex-1 flex-col gap-4 overflow-hidden">
        <section className="shrink-0 overflow-hidden rounded-lg ">
          <div className=" px-6 py-2">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div className="">
                <div className="">
                  <div className="text-4xl font-semibold tracking-tight text-white">
                    {form.name}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <PreviewDialogBtn />
                {!form.published && (
                  <>
                    <SaveFormBtn id={form.id} />
                    <PublishFormBtn id={form.id} />
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
        <div className="min-h-0 flex-1 overflow-hidden">
          <Designer />
        </div>
      </main>
      <DragOverlayWrapper />
    </DndContext>
  );
}

export default FormBuilder;
