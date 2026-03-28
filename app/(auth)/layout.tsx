import React, { type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import {
  BarChart3,
  CheckCircle2,
  Layers3,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(168,85,247,0.18),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(34,211,238,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent)]" />
      <div className="pointer-events-none absolute left-0 top-24 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto flex h-full w-full max-w-[1600px] flex-col px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="grid h-full flex-1 overflow-hidden rounded-[36px] border border-white/10 bg-black/25 shadow-[0_45px_160px_-85px_rgba(0,0,0,0.95)] backdrop-blur-xl lg:grid-cols-[1.1fr_0.9fr]">
          <section className="relative flex flex-col justify-between overflow-hidden border-b border-white/10 bg-white/[0.03] p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10 xl:p-12">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-fuchsia-400/70 via-violet-300/70 to-cyan-300/60" />
            <div className="absolute -right-16 top-16 h-56 w-56 rounded-full bg-fuchsia-500/10 blur-3xl" />
            <div className="absolute bottom-0 left-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="space-y-8">
              <div className="flex items-center justify-between gap-4">
                <Logo />
                <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-white/60 sm:flex">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                  Secure access
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/15 bg-fuchsia-400/8 px-3 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-fuchsia-100/80">
                  <Sparkles className="h-3.5 w-3.5" />
                  Build. Publish. Measure.
                </div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-white/55">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-300" />
                  Live response tracking
                </div>
              </div>

              <div className="max-w-2xl">
                <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl xl:text-6xl">
                  Forms that look sharp and convert even better.
                </h1>
                <p className="mt-5 max-w-xl text-base leading-7 text-white/60 sm:text-lg">
                  Launch polished forms, share them instantly, and watch
                  responses roll in with live analytics built right into the
                  workflow.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="group rounded-[26px] border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-fuchsia-300/20 hover:bg-white/[0.05]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-fuchsia-200 shadow-[0_20px_40px_-24px_rgba(192,132,252,0.9)]">
                    <Layers3 className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-lg font-medium text-white">
                    Drag and build
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Compose forms quickly with a flexible visual editor.
                  </p>
                </div>

                <div className="group rounded-[26px] border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-cyan-300/20 hover:bg-white/[0.05]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-cyan-200 shadow-[0_20px_40px_-24px_rgba(34,211,238,0.9)]">
                    <Send className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-lg font-medium text-white">
                    Share instantly
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Publish in seconds and send links that feel production
                    ready.
                  </p>
                </div>

                <div className="group rounded-[26px] border border-white/10 bg-white/[0.04] p-4 transition-colors duration-300 hover:border-emerald-300/20 hover:bg-white/[0.05]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-emerald-200 shadow-[0_20px_40px_-24px_rgba(52,211,153,0.9)]">
                    <BarChart3 className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-lg font-medium text-white">
                    Track responses
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/50">
                    Keep tabs on visits, submissions, and form performance.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="relative flex items-center justify-center overflow-hidden px-4 py-8 sm:px-8 lg:px-10">
            <div className="absolute left-10 top-10 h-40 w-40 rounded-full bg-fuchsia-500/10 blur-3xl" />
            <div className="absolute bottom-10 right-10 h-48 w-48 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative w-full max-w-[480px]">
              <div className="mb-6 space-y-3 text-center lg:text-left">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium uppercase tracking-[0.24em] text-white/60">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" />
                  Auth portal
                </p>
                <h2 className="text-3xl font-semibold tracking-tight text-white">
                  Welcome back to Tessera
                </h2>
                <p className="text-sm leading-6 text-white/55 sm:text-base">
                  Sign in to manage forms, review responses, and keep your
                  publishing flow moving.
                </p>
              </div>

              <div className="rounded-[32px] p-3">
                <div className="rounded-[28px] p-2 sm:p-3">
                  <main className="flex w-full items-center justify-center">
                    {children}
                  </main>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Layout;
