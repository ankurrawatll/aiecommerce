import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown, Sparkles } from "lucide-react";
import { Arc, Donut, Drift, HalfHollowCircle, QuarterCut } from "./shapes";

const WORDS = ["ENTERPRISE", "AI", "BUILT", "TO", "GROW", "YOUR", "BRAND"];

const PILLARS = [
  { label: "AI Voice Agents", icon: " voice" },
  { label: "Virtual Try-On", icon: " vision" },
  { label: "Autonomous Sales", icon: " automation" },
  { label: "Brand Avatars", icon: " identity" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-4 pt-32 pb-16 sm:px-8 sm:pt-40">
      {/* Hero Background Video with Cream/Ivory Overlay (~70% opacity) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover object-center scale-105"
        >
          <source src="/hero-bg.webm" type="video/webm" />
          <source src="/hero-bg-540p.mp4" type="video/mp4" />
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>
        {/* Cream / Ivory Overlay around 70% opacity for clear black typography contrast */}
        <div className="absolute inset-0 bg-[#F5F6F0]/70 backdrop-blur-[1px]" />
        {/* Bottom smooth fade out into next section */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F5F6F0] to-transparent" />
      </div>

      <Drift range={90} className="top-24 -left-10 z-10 opacity-80">
        <Donut size={130} fill="#8B9E87" />
      </Drift>
      <Drift range={-70} className="top-52 right-6 z-10 hidden opacity-80 md:block">
        <Arc size={170} />
      </Drift>
      <Drift range={140} className="bottom-10 left-1/3 z-10 hidden opacity-70 lg:block">
        <QuarterCut size={90} fill="#E2FF44" />
      </Drift>

      {/* Decorative shape badge placed at bottom-right corner to cover video watermark */}
      <Drift range={60} className="bottom-10 right-4 z-20 md:bottom-16 md:right-10">
        <div className="flex items-center gap-2.5 rounded-2xl border-2 border-[#0E1111] bg-[#E2FF44] p-3 shadow-[5px_5px_0px_#0E1111]">
          <HalfHollowCircle size={36} fill="#8B9E87" className="-rotate-45" />
          <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
            AI Studio · 2026
          </span>
        </div>
      </Drift>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#0E1111] bg-white px-3.5 py-1.5 shadow-[3px_3px_0px_#0E1111]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8B9E87] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4d7a45]" />
            </span>
            <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase">
              Now onboarding select enterprise brands
            </span>
          </div>

          <h1 className="font-display mt-7 text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.92] tracking-tight">
            {WORDS.map((w, i) => {
              const highlight = w === "GROW" ? "bg-[#E2FF44]" : w === "BRAND" ? "bg-[#8B9E87]" : null;
              return (
                <motion.span
                  key={w + i}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: "easeOut" }}
                  className="mr-3 inline-block"
                >
                  {highlight ? (
                    <span
                      className={`${highlight} inline-block -rotate-1 border-2 border-[#0E1111] px-2 shadow-[5px_5px_0px_#0E1111]`}
                    >
                      {w}
                    </span>
                  ) : (
                    w
                  )}
                </motion.span>
              );
            })}
          </h1>

          <p className="mt-7 max-w-xl text-base leading-relaxed text-[#0E1111]/75 sm:text-lg">
            We design, build, and integrate bespoke AI products for ambitious brands — voice,
            vision, and intelligent automation engineered to move the needle for your business.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#briefing"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0E1111] bg-[#E2FF44] px-6 py-3.5 font-mono text-sm font-bold tracking-wide uppercase shadow-[5px_5px_0px_#0E1111] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#0E1111] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              Request a Briefing <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#0E1111] bg-linear-to-b from-[#a3b59e] to-[#8B9E87] px-6 py-3.5 font-mono text-sm font-bold tracking-wide uppercase shadow-[5px_5px_0px_#0E1111] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#0E1111] active:translate-x-1 active:translate-y-1 active:shadow-none"
            >
              Explore Capabilities <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative"
        >
          <HalfHollowCircle size={80} className="absolute -top-8 -left-8 z-10 -rotate-12" />
          <Donut size={64} fill="#E2FF44" className="absolute -right-6 -bottom-8 z-10" />
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative rounded-3xl border-2 border-[#0E1111] bg-linear-to-br from-white via-white to-[#EAEFE8] p-6 shadow-[10px_10px_0px_#0E1111]"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
                Solutions we ship
              </span>
              <span className="rounded-full border-2 border-[#0E1111] bg-[#E2FF44] px-2 py-0.5 font-mono text-[10px] font-bold">
                AI
              </span>
            </div>
            <p className="font-display mt-6 text-2xl leading-tight tracking-tight">
              Custom AI products, engineered end-to-end for your brand.
            </p>
            <p className="mt-1 font-mono text-xs tracking-widest uppercase opacity-60">
              From first concept to full deployment
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {PILLARS.map((p) => (
                <div
                  key={p.label}
                  className="rounded-xl border-2 border-[#0E1111] bg-white p-3 shadow-[inset_0_1px_1px_rgba(255,255,255,0.8),3px_3px_0px_#0E1111]"
                >
                  <div className="font-display text-base">{p.label}</div>
                  <div className="font-mono text-[10px] tracking-widest uppercase opacity-60">
                    {p.icon}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-5 flex items-center gap-2 rounded-xl border-2 border-[#0E1111] bg-[#8B9E87] px-3 py-2">
              <Sparkles className="h-4 w-4" />
              <span className="font-mono text-[11px] font-bold tracking-wide uppercase">
                Engineered for enterprise commerce
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
