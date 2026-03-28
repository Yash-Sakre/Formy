"use client";

import React, { useRef, useState } from "react";
import { FormElementInstance, FormElements } from "./FormElements";
import { Button } from "./ui/button";
import { toast } from "@/hooks/use-toast";
import { ImSpinner2 } from "react-icons/im";
import { SubmitForm } from "@/actions/form";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  ClipboardCheck,
  Gauge,
  LockKeyhole,
  RefreshCw,
  SendHorizonal,
  Sparkles,
} from "lucide-react";

const DISPLAY_ELEMENT_TYPES = new Set([
  "TitleField",
  "SubTitleField",
  "ParagraphField",
  "SeparatorField",
  "SpacerField",
]);

function isInteractiveElement(element: FormElementInstance) {
  return !DISPLAY_ELEMENT_TYPES.has(element.type);
}

function getFieldLabel(element: FormElementInstance) {
  const attributes = element.extraAttribute ?? {};

  if (
    typeof attributes.label === "string" &&
    attributes.label.trim().length > 0
  ) {
    return attributes.label;
  }

  if (
    typeof attributes.title === "string" &&
    attributes.title.trim().length > 0
  ) {
    return attributes.title;
  }

  return element.type.replace(/Field$/, "");
}

function FormSubmitPage({
  formUrl,
  content,
  title,
  description,
}: {
  formUrl: string;
  content: FormElementInstance[];
  title?: string;
  description?: string;
}) {
  const formValue = useRef<{ [key: string]: string }>({});
  const fieldRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const [formRevision, setFormRevision] = useState(0);
  const [formErrors, setFormErrors] = useState<{ [key: string]: boolean }>({});
  const [answeredFields, setAnsweredFields] = useState<{
    [key: string]: string;
  }>({});
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  const answerableFields = content.filter(isInteractiveElement);
  const requiredFields = answerableFields.filter(
    (field) => field.extraAttribute?.required === true,
  );
  const completedRequiredCount = requiredFields.reduce((count, field) => {
    const value = formValue.current[field.id];

    if (
      typeof value === "string" &&
      FormElements[field.type].validate(field, value)
    ) {
      return count + 1;
    }

    return count;
  }, 0);
  const remainingRequiredCount = Math.max(
    requiredFields.length - completedRequiredCount,
    0,
  );

  const answeredCount = answerableFields.reduce((count, field) => {
    const value = answeredFields[field.id];

    if (typeof value === "string" && value.trim().length > 0) {
      return count + 1;
    }

    return count;
  }, 0);

  const completionRate =
    answerableFields.length > 0
      ? Math.min(
          100,
          Math.round((answeredCount / answerableFields.length) * 100),
        )
      : 100;

  const validateForm = () => {
    const nextErrors: { [key: string]: boolean } = {};

    for (const field of content) {
      const actualValue = formValue.current[field.id] || "";
      const valid = FormElements[field.type].validate(field, actualValue);

      if (!valid) {
        nextErrors[field.id] = true;
      }
    }

    setFormErrors(nextErrors);
    return nextErrors;
  };

  const scrollToFirstInvalidField = (errors: { [key: string]: boolean }) => {
    const firstInvalidField = content.find((field) => errors[field.id]);

    if (!firstInvalidField) {
      return;
    }

    fieldRefs.current[firstInvalidField.id]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  const submitValue = (key: string, value: string) => {
    formValue.current[key] = value;
    setAnsweredFields((currentValues) => ({
      ...currentValues,
      [key]: value,
    }));

    setFormErrors((currentErrors) => {
      if (!currentErrors[key]) {
        return currentErrors;
      }

      const nextErrors = { ...currentErrors };
      delete nextErrors[key];
      return nextErrors;
    });
  };

  const resetForm = () => {
    formValue.current = {};
    setAnsweredFields({});
    setFormErrors({});
    setSubmitted(false);
    setPending(false);
    setFormRevision((currentRevision) => currentRevision + 1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submitForm = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    await Promise.resolve();

    const nextErrors = validateForm();
    const invalidFields = Object.keys(nextErrors);

    if (invalidFields.length > 0) {
      scrollToFirstInvalidField(nextErrors);

      toast({
        title: "Form Error",
        description: `Please review ${invalidFields.length} field${
          invalidFields.length > 1 ? "s" : ""
        } before submitting.`,
        variant: "destructive",
      });
      return;
    }

    setPending(true);

    try {
      const jsonContent = JSON.stringify(formValue.current);
      await SubmitForm(formUrl, jsonContent);
      setSubmitted(true);
    } catch {
      toast({
        title: "Form Error",
        description: "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setPending(false);
    }
  };

  if (submitted) {
    return (
      <div className="relative min-h-screen overflow-hidden">
        <div className="mx-auto flex min-h-[calc(100vh-4rem)] items-center justify-center">
          <div className="w-full overflow-hidden rounded-[36px] border border-emerald-400/15 bg-black/30 p-1">
            <div className="rounded-[32px] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(52,211,153,0.16),transparent_28%),rgba(8,8,12,0.92)] px-6 py-10 sm:px-10">
              <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-[28px] border border-emerald-300/20 bg-emerald-400/10 text-emerald-200">
                  <CheckCircle2 className="h-10 w-10" />
                </div>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-white/65">
                  <Sparkles className="h-4 w-4 text-emerald-200" />
                  Submission received
                </div>

                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Thanks, you are all set.
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
                  Your response for {title || "this form"} has been recorded
                  successfully. You can close this page or send another
                  response.
                </p>

                <div className="mt-8 grid w-full gap-4 sm:grid-cols-3">
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-left">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Status
                    </p>
                    <p className="mt-2 text-lg font-medium text-white">
                      Saved instantly
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-left">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Required fields
                    </p>
                    <p className="mt-2 text-lg font-medium text-white">
                      {requiredFields.length} completed
                    </p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4 text-left">
                    <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                      Form link
                    </p>
                    <p className="mt-2 truncate text-lg font-medium text-white">
                      /submit/{formUrl}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                  <Button
                    type="button"
                    onClick={resetForm}
                    size="lg"
                    className="h-12 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 px-6 text-white shadow-[0_24px_60px_-24px_rgba(168,85,247,0.85)]"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Submit another response
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    className="h-12 rounded-2xl border-white/10 bg-white/[0.03] px-6 text-white hover:bg-white/[0.08]"
                    onClick={() =>
                      window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                  >
                    Review this page
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full flex-col gap-8 lg:flex-row lg:items-start">
        <aside className="w-full lg:sticky  lg:max-w-[360px]">
          <div className="overflow-hidden rounded-[34px] border border-white/10 bg-black/30 p-1">
            <div className="rounded-[30px] border border-white/10 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.18),transparent_34%),rgba(8,8,12,0.9)] p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.28em] text-white/65">
                <Sparkles className="h-4 w-4 text-fuchsia-200" />
                Live form
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white">
                {title || "Complete your response"}
              </h1>
              <p className="mt-4 text-base leading-7 text-white/58">
                {description ||
                  "Take a minute to fill this out. Required fields are marked clearly, and we will flag anything missing before it submits."}
              </p>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Questions
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {answerableFields.length}
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Required
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {requiredFields.length}
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Progress
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-white">
                    {completionRate}%
                  </p>
                </div>
                <div className="rounded-[24px] border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/40">
                    Save mode
                  </p>
                  <p className="mt-2 text-lg font-semibold text-white">
                    Instant
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-[28px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 items-center justify-center rounded-2xl border border-emerald-400/15 bg-emerald-400/10 text-emerald-200 shrink-0">
                <LockKeyhole className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">
                  Smooth submit flow
                </p>
                <p className="mt-1 text-sm leading-6 text-white/55">
                  Required fields are highlighted, progress updates as you go,
                  and the page jumps to the first issue if anything needs a fix.
                </p>
              </div>
            </div>
          </div>
        </aside>

        <section className="w-full flex-1">
          <div className="overflow-hidden rounded-[36px] border border-white/10 bg-black/25 p-1 shadow-[0_45px_140px_-90px_rgba(34,211,238,0.65)] backdrop-blur-xl">
            <div className="rounded-[32px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] px-4 py-6 sm:px-8 sm:py-8">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-white/55">
                      <ClipboardCheck className="h-4 w-4 text-cyan-200" />
                      Response panel
                    </div>
                    <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">
                      Fill in the form and send it off
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-white/55 sm:text-base">
                      Required questions are marked with an asterisk. We will
                      catch any missing details before the response is
                      submitted.
                    </p>
                  </div>

                  <div className="min-w-[220px] rounded-[24px] border border-white/10 bg-black/25 p-4">
                    <div className="flex items-center justify-between text-sm text-white/55">
                      <span className="inline-flex items-center gap-2">
                        <Gauge className="h-4 w-4 text-fuchsia-200" />
                        Completion
                      </span>
                      <span className="font-medium text-white">
                        {completionRate}%
                      </span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/8">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-400 transition-all duration-500"
                        style={{ width: `${completionRate}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <form
                key={formRevision}
                className="mt-6 space-y-6"
                onSubmit={submitForm}
              >
                {content.map((element) => {
                  const FormComponent =
                    FormElements[element.type].formComponent;
                  const isInteractive = isInteractiveElement(element);

                  return (
                    <div
                      key={element.id}
                      ref={(node) => {
                        fieldRefs.current[element.id] = node;
                      }}
                      className={cn(
                        "transition-all duration-300",
                        isInteractive &&
                          "rounded-[28px] border border-white/10 bg-white/[0.03] p-5 sm:p-6",
                        isInteractive &&
                          !formErrors[element.id] &&
                          "hover:border-white/15 hover:bg-white/[0.04]",
                        formErrors[element.id] &&
                          "rounded-[28px] border border-rose-400/50 bg-rose-500/8 p-5 shadow-[0_0_0_1px_rgba(251,113,133,0.08)] sm:p-6",
                      )}
                    >
                      <FormComponent
                        elementInstance={element}
                        submitValue={submitValue}
                        isValid={formErrors[element.id]}
                        defaultValue={formValue.current[element.id]}
                      />
                    </div>
                  );
                })}

                <div className="sticky bottom-4 z-10 pt-4">
                  <div className="flex flex-col gap-4 rounded-[28px] border border-white/10 bg-black/55 p-4 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:flex-row sm:items-center sm:justify-between sm:p-5">
                    <div>
                      <p className="text-sm font-medium text-white">
                        {requiredFields.length > 0
                          ? remainingRequiredCount > 0
                            ? `${remainingRequiredCount} required field${
                                remainingRequiredCount > 1 ? "s" : ""
                              } still need attention before submit.`
                            : "All required fields look good. You can submit when ready."
                          : "This form is ready to submit whenever you are."}
                      </p>
                      <p className="mt-1 text-sm text-white/50">
                        {answeredCount} of {answerableFields.length} response
                        field
                        {answerableFields.length !== 1 ? "s" : ""} completed.
                      </p>
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={pending}
                      className="h-12 rounded-2xl bg-gradient-to-r from-fuchsia-500 via-violet-500 to-cyan-500 px-6 text-white shadow-[0_24px_60px_-24px_rgba(168,85,247,0.85)] hover:opacity-95"
                    >
                      {pending ? (
                        <>
                          <ImSpinner2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <SendHorizonal className="mr-2 h-4 w-4" />
                          Submit form
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default FormSubmitPage;
