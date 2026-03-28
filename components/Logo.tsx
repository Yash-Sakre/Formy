import Link from "next/link";
import { LayoutPanelTop } from "lucide-react";

export function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 transition-transform duration-300 hover:scale-[1.01]"
    >
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/12 bg-gradient-to-br from-fuchsia-500/30 via-violet-500/20 to-cyan-400/20 text-white shadow-[0_16px_40px_-22px_rgba(192,132,252,0.95)]">
        <LayoutPanelTop className="h-5 w-5" />
      </span>
      <span className="flex flex-col">
        <span className="text-[0.65rem] uppercase tracking-[0.32em] text-white/45">
          Form Studio
        </span>
        <span className="text-xl font-semibold tracking-tight text-white">
          Tessera
        </span>
      </span>
    </Link>
  );
}
