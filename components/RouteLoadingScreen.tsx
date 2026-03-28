import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";
import { LoaderCircle, Sparkles } from "lucide-react";

type RouteLoadingScreenProps = {
  title?: string;
  description?: string;
  compact?: boolean;
  className?: string;
};

export function RouteLoadingScreen({
  title = "Loading your next page",
  description = "Pulling data, preparing the layout, and getting everything ready.",
  compact = false,
  className,
}: RouteLoadingScreenProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-[34px] border border-white/10 bg-black/25 p-1 shadow-[0_35px_120px_-70px_rgba(168,85,247,0.6)] backdrop-blur-xl",
        compact ? "min-h-[70vh]" : "min-h-screen",
        className,
      )}
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-white/5">
        <div className="h-full w-1/3 animate-pulse rounded-full bg-gradient-to-r from-fuchsia-400 via-violet-400 to-cyan-400" />
      </div>

      <div className="absolute left-8 top-10 h-28 w-28 rounded-full bg-fuchsia-500/15 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-36 w-36 rounded-full bg-cyan-400/10 blur-3xl" />

      <div
        className={cn(
          "relative flex h-full w-full items-center justify-center px-4 py-8 sm:px-8",
          compact ? "min-h-[70vh]" : "min-h-screen",
        )}
      >
        <div className="w-full max-w-5xl rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.015))] p-5 sm:p-7">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.24em] text-white/60">
                <Sparkles className="h-4 w-4 text-fuchsia-300" />
                Navigation loader
              </div>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] border border-white/10 bg-white/[0.05] text-white">
                  <LoaderCircle className="h-7 w-7 animate-spin" />
                </div>
                <div className="space-y-2">
                  <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                    {title}
                  </h2>
                  <p className="max-w-xl text-sm leading-6 text-white/55 sm:text-base">
                    {description}
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <Skeleton className="h-5 w-40 rounded-full bg-white/10" />
                <Skeleton className="h-14 w-full rounded-[20px] bg-white/10" />
                <Skeleton className="h-14 w-[92%] rounded-[20px] bg-white/10" />
                <Skeleton className="h-28 w-full rounded-[24px] bg-white/10" />
              </div>
            </div>

            <div className="grid gap-4">
              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-5 w-28 rounded-full bg-white/10" />
                  <Skeleton className="h-9 w-9 rounded-2xl bg-white/10" />
                </div>
                <Skeleton className="mt-5 h-10 w-24 rounded-2xl bg-white/10" />
                <Skeleton className="mt-3 h-4 w-full rounded-full bg-white/10" />
                <Skeleton className="mt-2 h-4 w-4/5 rounded-full bg-white/10" />
              </div>

              <div className="rounded-[28px] border border-white/10 bg-white/[0.03] p-5">
                <Skeleton className="h-5 w-32 rounded-full bg-white/10" />
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <Skeleton className="h-24 rounded-[22px] bg-white/10" />
                  <Skeleton className="h-24 rounded-[22px] bg-white/10" />
                  <Skeleton className="h-24 rounded-[22px] bg-white/10" />
                  <Skeleton className="h-24 rounded-[22px] bg-white/10" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
