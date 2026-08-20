import { ShieldCheck, Zap, CheckCircle2 } from "lucide-react";
import { Arc, Drift } from "./shapes";

const ITEMS = [
  {
    icon: CheckCircle2,
    title: "Seamless Commerce Integration",
    body: "We integrate top-notch AI into your existing storefront and tooling with zero friction across your stack.",
    bg: "bg-white",
  },
  {
    icon: ShieldCheck,
    title: "Private & Brand-Safe AI",
    body: "Models fine-tuned around your brand catalog and data. Proprietary, private, and built only for you.",
    bg: "bg-[#EAEFE8]",
  },
  {
    icon: Zap,
    title: "Built for Scale",
    body: "High-concurrency enterprise cloud architecture engineered to handle peak-season demand.",
    bg: "bg-[#E2FF44]",
  },
];

export function TechGrid() {
  return (
    <section className="relative overflow-hidden px-4 py-24 sm:px-8">
      <Drift range={80} className="top-10 right-4 hidden opacity-60 lg:block">
        <Arc size={150} stroke="#8B9E87" />
      </Drift>
      <div className="relative mx-auto max-w-6xl">
        <h2 className="font-display max-w-3xl text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[0.95] tracking-tight">
          ENTERPRISE-GRADE BY DEFAULT.
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {ITEMS.map(({ icon: Icon, title, body, bg }) => (
            <div
              key={title}
              className={`${bg} rounded-2xl border-2 border-[#0E1111] p-6 shadow-[6px_6px_0px_#0E1111] transition-all duration-150 hover:-translate-y-1 hover:shadow-[10px_10px_0px_#0E1111]`}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-[#0E1111] bg-white shadow-[3px_3px_0px_#0E1111]">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="font-display mt-5 text-xl leading-tight tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#0E1111]/75">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
