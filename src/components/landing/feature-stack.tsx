import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { useRef, useEffect, useState, type ReactNode } from "react";
import { PhoneCall, Sparkles, ShoppingBag, Play, CheckCircle2, Pause, SkipForward } from "lucide-react";

function VoiceMock() {
  return (
    <div className="rounded-2xl border-2 border-[#0E1111] bg-white p-5 shadow-[6px_6px_0px_#0E1111]">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#0E1111] bg-[#E2FF44]">
          <PhoneCall className="h-5 w-5" />
        </div>
        <div>
          <div className="font-mono text-[11px] font-bold tracking-widest uppercase">
            Outbound · Maya AI
          </div>
          <div className="font-mono text-[10px] opacity-60">Live session · 02:14</div>
        </div>
      </div>
      <div className="mt-5 flex h-16 items-end gap-1">
        {Array.from({ length: 34 }).map((_, i) => (
          <motion.span
            key={i}
            className="flex-1 rounded-sm border border-[#0E1111] bg-[#8B9E87]"
            animate={{ height: [`${15 + ((i * 13) % 55)}%`, `${25 + ((i * 29) % 75)}%`, `${15 + ((i * 13) % 55)}%`] }}
            transition={{ duration: 1.4, repeat: Infinity, delay: i * 0.04, ease: "easeInOut" }}
          />
        ))}
      </div>
      <p className="mt-5 rounded-xl border-2 border-[#0E1111] bg-[#EAEFE8] p-3 text-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.12)]">
        “Hi Sarah — your saved items are waiting. Want me to reserve your size and share a
        checkout link?”
      </p>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#0E1111] bg-[#E2FF44] px-3 py-1 font-mono text-[11px] font-bold shadow-[3px_3px_0px_#0E1111]">
        AUTONOMOUS OUTREACH
      </div>
    </div>
  );
}

function FittingMock() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.3 });

  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current.play().catch(() => {});
      } else {
        videoRef.current.pause();
      }
    }
  }, [isInView]);

  return (
    <div className="rounded-2xl border-2 border-[#0E1111] bg-white p-5 shadow-[6px_6px_0px_#0E1111]">
      <div className="relative h-56 overflow-hidden rounded-xl border-2 border-[#0E1111] bg-black">
        <video
          ref={videoRef}
          preload="metadata"
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/tryon-loop.webm" type="video/webm" />
          <source src="/tryon-loop-540p.mp4" type="video/mp4" />
          <source src="/tryon-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute bottom-3 right-3 rounded border border-[#E2FF44]/40 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-[#E2FF44] uppercase backdrop-blur-xs">
          Virtual Try-On
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {["Complete the look", "Smart pairings", "Personalized picks", "Higher AOV"].map((b) => (
          <span
            key={b}
            className="rounded-full border-2 border-[#0E1111] bg-white px-3 py-1 font-mono text-[10px] font-bold tracking-wide uppercase shadow-[3px_3px_0px_#0E1111]"
          >
            {b}
          </span>
        ))}
      </div>
    </div>
  );
}

function ChatMock() {
  return (
    <div className="rounded-2xl border-2 border-[#0E1111] bg-[#F5F6F0] p-5 shadow-[6px_6px_0px_#0E1111]">
      <div className="space-y-3">
        <div className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm border-2 border-[#0E1111] bg-[#8B9E87] px-3 py-2 text-sm">
          Where is my order?
        </div>
        <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm border-2 border-[#0E1111] bg-white px-3 py-2 text-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1)]">
          Out for delivery, arriving today 6PM. Want the tracking link?
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-xl border-2 border-[#0E1111] bg-white p-3">
        <div className="h-12 w-12 rounded-lg border-2 border-[#0E1111] bg-[#EAEFE8]" />
        <div className="flex-1">
          <div className="font-mono text-[11px] font-bold uppercase">Linen Overshirt · M</div>
          <div className="font-mono text-[10px] opacity-60">In stock · 12 left</div>
        </div>
        <button className="rounded-lg border-2 border-[#0E1111] bg-[#E2FF44] px-3 py-1.5 font-mono text-[10px] font-bold uppercase shadow-[3px_3px_0px_#0E1111] transition-all duration-150 active:translate-x-1 active:translate-y-1 active:shadow-none">
          Checkout
        </button>
      </div>
    </div>
  );
}

function AvatarMock() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(videoRef, { amount: 0.3 });
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (videoRef.current) {
      if (isInView) {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
    }
  }, [isInView]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="rounded-2xl border-2 border-[#0E1111] bg-white p-5 shadow-[6px_6px_0px_#0E1111]">
      <div className="relative h-56 overflow-hidden rounded-xl border-2 border-[#0E1111] bg-black">
        <video
          ref={videoRef}
          preload="metadata"
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        >
          <source src="/avatar-loop.webm" type="video/webm" />
          <source src="/avatar-loop-540p.mp4" type="video/mp4" />
          <source src="/avatar-loop.mp4" type="video/mp4" />
        </video>
        <div className="absolute bottom-3 right-3 rounded border border-[#E2FF44]/40 bg-black/70 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-[#E2FF44] uppercase backdrop-blur-xs">
          Avatar
        </div>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <button
          onClick={togglePlay}
          className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-[#0E1111] bg-white shadow-[3px_3px_0px_#0E1111] transition-all duration-150 hover:bg-[#E2FF44] active:translate-x-1 active:translate-y-1 active:shadow-none"
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div className="flex h-9 flex-1 items-end gap-0.5">
          {Array.from({ length: 28 }).map((_, i) => (
            <motion.span
              key={i}
              className="flex-1 bg-[#0E1111]"
              animate={{
                height: isPlaying
                  ? [`${20 + ((i * 17) % 60)}%`, `${30 + ((i * 31) % 70)}%`, `${20 + ((i * 17) % 60)}%`]
                  : "15%",
              }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.03 }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

type Feature = {
  index: string;
  title: string;
  body: string;
  bg: string;
  icon: ReactNode;
  mock: ReactNode;
};

const FEATURES: Feature[] = [
  {
    index: "01",
    title: "AI Voice Agents for Engagement",
    body: "Autonomous voice agents that reach out to your customers with polite, contextual conversations — answering questions and guiding them to a purchase.",
    bg: "bg-[#8B9E87]",
    icon: <PhoneCall className="h-5 w-5" />,
    mock: <VoiceMock />,
  },
  {
    index: "02",
    title: "Virtual Try-On & Smart Recommendations",
    body: "Shoppers try products on digitally based on size and body type while the style engine auto-suggests matching pieces and accessories to multiply AOV.",
    bg: "bg-[#F5F6F0]",
    icon: <Sparkles className="h-5 w-5" />,
    mock: <FittingMock />,
  },
  {
    index: "03",
    title: "24/7 Autonomous Sales & Support",
    body: "Order tracking, instant inventory lookup and high-intent purchasing support operating round the clock, in every timezone.",
    bg: "bg-white",
    icon: <ShoppingBag className="h-5 w-5" />,
    mock: <ChatMock />,
  },
  {
    index: "04",
    title: "Founder & Brand AI Avatars",
    body: "Scalable video and interactive AI brand personalities that engage every shopper personally — founder-level presence at infinite scale.",
    bg: "bg-[#E2FF44]",
    icon: <CheckCircle2 className="h-5 w-5" />,
    mock: <AvatarMock />,
  },
];

function StackCard({ feature, i, total }: { feature: Feature; i: number; total: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.94, 1]);

  return (
    <div ref={ref} className="sticky" style={{ top: `${96 + i * 22}px` }}>
      <motion.article
        style={{ scale }}
        className={`${feature.bg} grid gap-8 rounded-[28px] border-2 border-[#0E1111] p-6 shadow-[10px_10px_0px_#0E1111] sm:p-10 lg:grid-cols-2`}
      >
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[#0E1111] bg-white shadow-[3px_3px_0px_#0E1111]">
              {feature.icon}
            </span>
            <span className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase">
              {feature.index} / {String(total).padStart(2, "0")}
            </span>
          </div>
          <h3 className="font-display mt-6 text-[clamp(1.7rem,3.4vw,2.9rem)] leading-[0.98] tracking-tight">
            {feature.title}
          </h3>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#0E1111]/75">
            {feature.body}
          </p>
        </div>
        <div className="self-center">{feature.mock}</div>
      </motion.article>
    </div>
  );
}

export function FeatureStack() {
  return (
    <section id="features" className="px-4 py-24 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <span className="rounded-full border-2 border-[#0E1111] bg-white px-3 py-1 font-mono text-[10px] font-bold tracking-[0.2em] uppercase shadow-[3px_3px_0px_#0E1111]">
          Core AI Capabilities
        </span>
        <h2 className="font-display mt-6 max-w-3xl text-[clamp(2rem,5vw,3.6rem)] leading-[0.95] tracking-tight">
          FOUR AGENTS. ONE AI STACK.
        </h2>
        <div className="mt-14 space-y-10">
          {FEATURES.map((f, i) => (
            <StackCard key={f.index} feature={f} i={i} total={FEATURES.length} />
          ))}
        </div>
      </div>
    </section>
  );
}
