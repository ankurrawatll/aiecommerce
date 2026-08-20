import { ArrowUpRight } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-8">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border-2 border-[#0E1111] bg-white/80 px-4 py-2.5 shadow-[4px_4px_0px_#0E1111] backdrop-blur-md">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="/logo.png" alt="Dharma Angels AI Logo" className="h-8 w-8 rounded-md object-contain" />
          <span className="font-display text-base tracking-tight sm:text-lg">Dharma Angels</span>
        </a>
        <div className="hidden items-center gap-2 lg:flex">
          <span className="rounded-full border-2 border-[#0E1111] bg-[#EAEFE8] px-3 py-1 font-mono text-[10px] font-bold tracking-widest uppercase">
            Enterprise AI Studio
          </span>
          <span className="rounded-full border-2 border-[#0E1111] bg-white px-3 py-1 font-mono text-[10px] font-bold tracking-widest uppercase">
            Voice · Vision · Automation
          </span>
        </div>
        <a
          href="#briefing"
          className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#0E1111] bg-[#E2FF44] px-4 py-2 font-mono text-[11px] font-bold tracking-widest uppercase shadow-[3px_3px_0px_#0E1111] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0E1111] active:translate-x-1 active:translate-y-1 active:shadow-none"
        >
          Book Briefing <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </nav>
    </header>
  );
}
