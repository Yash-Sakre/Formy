import React from "react";
import { UserButton } from "@clerk/nextjs";
import { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { Sparkles } from "lucide-react";

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-screen overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative mx-auto flex h-full w-full flex-col overflow-hidden px-4 pb-8 sm:px-6 lg:px-8">
        <nav className="sticky top-0 z-30 shrink-0 py-4">
          <div className="flex items-center justify-between rounded-[28px] border border-white/10 bg-black/45 px-4 py-3 shadow-[0_20px_60px_-35px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:px-6">
            <div className="flex items-center gap-4">
              <Logo />
              <div className="hidden h-10 w-px bg-white/10 md:block" />
              <div className="hidden md:flex md:flex-col">
                <span className="text-sm font-medium text-white/90">
                  Dashboard workspace
                </span>
                <span className="text-xs text-white/45">
                  Track performance and shape better forms.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-full border border-fuchsia-400/20 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/70 sm:flex">
                <Sparkles className="h-3.5 w-3.5 text-fuchsia-300" />
                Live dashboard
              </div>
              <div className="">
                <UserButton />
              </div>
            </div>
          </div>
        </nav>
        <main className="flex w-full flex-1 min-h-0 overflow-y-auto overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}

export default Layout;
