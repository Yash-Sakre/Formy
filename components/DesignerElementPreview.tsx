import { cn } from "@/lib/utils";
import { Check, ChevronDown } from "lucide-react";
import React, { CSSProperties, ReactNode } from "react";

type Tone = "fuchsia" | "cyan" | "emerald" | "amber";

const toneClasses: Record<
  Tone,
  {
    dot: string;
    badge: string;
    meta: string;
    line: string;
  }
> = {
  fuchsia: {
    dot: "bg-fuchsia-300",
    badge: "border-fuchsia-300/20 bg-fuchsia-400/10 text-fuchsia-100",
    meta: "border-fuchsia-300/15 bg-fuchsia-400/10 text-fuchsia-100/80",
    line: "from-fuchsia-300/0 via-fuchsia-300/60 to-cyan-300/0",
  },
  cyan: {
    dot: "bg-cyan-300",
    badge: "border-cyan-300/20 bg-cyan-400/10 text-cyan-100",
    meta: "border-cyan-300/15 bg-cyan-400/10 text-cyan-100/80",
    line: "from-cyan-300/0 via-cyan-300/60 to-fuchsia-300/0",
  },
  emerald: {
    dot: "bg-emerald-300",
    badge: "border-emerald-300/20 bg-emerald-400/10 text-emerald-100",
    meta: "border-emerald-300/15 bg-emerald-400/10 text-emerald-100/80",
    line: "from-emerald-300/0 via-emerald-300/60 to-cyan-300/0",
  },
  amber: {
    dot: "bg-amber-300",
    badge: "border-amber-300/20 bg-amber-400/10 text-amber-100",
    meta: "border-amber-300/15 bg-amber-400/10 text-amber-100/80",
    line: "from-amber-300/0 via-amber-300/60 to-fuchsia-300/0",
  },
};

export function DesignerElementShell({
  badge,
  title,
  meta,
  helperText,
  required,
  tone = "fuchsia",
  className,
  children,
}: {
  badge: string;
  title?: string;
  meta?: string;
  helperText?: string;
  required?: boolean;
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  const toneClass = toneClasses[tone];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[22px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.02))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]",
        className
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r",
          toneClass.line
        )}
      />
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="space-y-2">
          <div
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em]",
              toneClass.badge
            )}
          >
            <span className={cn("h-1.5 w-1.5 rounded-full", toneClass.dot)} />
            {badge}
          </div>
          {(title || required) && (
            <div className="flex flex-wrap items-center gap-2">
              {title && (
                <p className="text-sm font-semibold tracking-wide text-white/92">
                  {title}
                </p>
              )}
              {required && (
                <span className="rounded-full border border-amber-300/20 bg-amber-400/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-amber-100">
                  Required
                </span>
              )}
            </div>
          )}
        </div>
        {meta && (
          <div
            className={cn(
              "rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.18em]",
              toneClass.meta
            )}
          >
            {meta}
          </div>
        )}
      </div>
      <div className="space-y-3">{children}</div>
      {helperText && (
        <p className="mt-4 text-xs leading-5 text-white/45">{helperText}</p>
      )}
    </div>
  );
}

export function DesignerPreviewInput({
  placeholder,
  prefix,
  suffix,
  className,
}: {
  placeholder: string;
  prefix?: ReactNode;
  suffix?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-12 items-center gap-3 rounded-[16px] border border-white/10 bg-black/35 px-4 text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className
      )}
    >
      {prefix}
      <span className="truncate text-white/35">{placeholder}</span>
      {suffix && <div className="ml-auto flex items-center">{suffix}</div>}
    </div>
  );
}

export function DesignerPreviewTextarea({
  rows = 3,
  className,
}: {
  rows?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-[18px] border border-white/10 bg-black/35 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className
      )}
    >
      <div className="space-y-2">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className={cn(
              "h-2.5 rounded-full bg-white/10",
              index === rows - 1 ? "w-2/3" : "w-full"
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function DesignerPreviewCheckboxRow({
  label,
  description,
  checked = false,
  className,
}: {
  label: string;
  description?: string;
  checked?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[18px] border border-white/10 bg-black/35 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]",
        className
      )}
    >
      <div
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
          checked
            ? "border-fuchsia-300/60 bg-fuchsia-400/20 text-fuchsia-100"
            : "border-white/20 bg-white/[0.03] text-transparent"
        )}
      >
        <Check className="h-3.5 w-3.5" />
      </div>
      <div className="min-w-0 flex-1 space-y-1">
        <p className="text-sm font-medium text-white/90">{label}</p>
        {description && (
          <p className="text-xs leading-5 text-white/45">{description}</p>
        )}
      </div>
    </div>
  );
}

export function DesignerPreviewSelect({
  placeholder,
  className,
}: {
  placeholder: string;
  className?: string;
}) {
  return (
    <DesignerPreviewInput
      placeholder={placeholder}
      className={className}
      suffix={<ChevronDown className="h-4 w-4 text-white/35" />}
    />
  );
}

export function DesignerPreviewSeparator() {
  return (
    <div className="flex items-center gap-3 py-2">
      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/25 to-white/8" />
      <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/35">
        Section break
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-white/8 via-white/25 to-transparent" />
    </div>
  );
}

export function DesignerPreviewSpacer({
  height,
}: {
  height: number;
}) {
  const spacerStyle: CSSProperties = {
    height,
    minHeight: height,
  };

  return (
    <div className="rounded-[18px] border border-dashed border-white/15 bg-black/25 p-3">
      <div
        className="w-full rounded-[14px] border border-dashed border-fuchsia-300/20 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.02),rgba(255,255,255,0.02)_10px,transparent_10px,transparent_20px)]"
        style={spacerStyle}
      />
    </div>
  );
}
