import { Donut, HalfHollowCircle } from "./shapes";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t-2 border-[#0E1111] bg-[#0E1111] px-4 pt-16 pb-8 text-[#F5F6F0] sm:px-8">
      <HalfHollowCircle size={120} className="absolute -bottom-10 -left-10 opacity-90" fill="#8B9E87" />
      <Donut size={100} className="absolute -top-8 right-4 opacity-90" fill="#E2FF44" />
      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-wrap gap-x-8 gap-y-3 font-mono text-[11px] font-bold tracking-widest uppercase">
          <a href="#features" className="hover:text-[#E2FF44]">
            Capabilities
          </a>
          <a href="#briefing" className="hover:text-[#E2FF44]">
            Briefing
          </a>
          <a
            href="https://wa.me/628873102850"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#E2FF44]"
          >
            WhatsApp +62 887-310-2850
          </a>
        </div>
        <h2 className="font-display mt-12 text-[clamp(2.2rem,13vw,11rem)] leading-[0.82] tracking-tighter text-[#F5F6F0]">
          DHARMA<span className="text-[#E2FF44]"> ANGELS</span> AI
        </h2>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#F5F6F0]/25 pt-6 font-mono text-[10px] tracking-widest uppercase opacity-70">
          <span>© {new Date().getFullYear()} Dharma Angels AI. All rights reserved.</span>
          <span>Enterprise commerce AI · Custom product engineering</span>
        </div>
      </div>
    </footer>
  );
}
