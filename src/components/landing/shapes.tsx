import { motion, useScroll, useTransform } from "framer-motion";
import type { ReactNode } from "react";

export function HalfHollowCircle({
  size = 120,
  fill = "#E2FF44",
  className = "",
}: {
  size?: number;
  fill?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M50 4 A46 46 0 0 1 50 96 Z" fill={fill} />
      <circle cx="50" cy="50" r="46" fill="none" stroke="#0E1111" strokeWidth="4" />
      <line x1="50" y1="4" x2="50" y2="96" stroke="#0E1111" strokeWidth="4" />
    </svg>
  );
}

export function Donut({
  size = 100,
  fill = "#8B9E87",
  className = "",
}: {
  size?: number;
  fill?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill={fill} stroke="#0E1111" strokeWidth="4" />
      <circle cx="50" cy="50" r="18" fill="#F5F6F0" stroke="#0E1111" strokeWidth="4" />
    </svg>
  );
}

export function Arc({
  size = 140,
  stroke = "#0E1111",
  className = "",
}: {
  size?: number;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M6 94 A88 88 0 0 1 94 6" fill="none" stroke={stroke} strokeWidth="5" />
      <path d="M28 94 A66 66 0 0 1 94 28" fill="none" stroke={stroke} strokeWidth="5" />
    </svg>
  );
}

export function QuarterCut({
  size = 90,
  fill = "#8B9E87",
  className = "",
}: {
  size?: number;
  fill?: string;
  className?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path d="M4 96 L4 4 A92 92 0 0 1 96 96 Z" fill={fill} stroke="#0E1111" strokeWidth="4" />
    </svg>
  );
}

export function Drift({
  children,
  range = 120,
  className = "",
}: {
  children: ReactNode;
  range?: number;
  className?: string;
}) {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -range]);
  const rotate = useTransform(scrollYProgress, [0, 1], [0, range / 6]);
  return (
    <motion.div style={{ y, rotate }} className={`pointer-events-none absolute ${className}`}>
      {children}
    </motion.div>
  );
}

export function Stamp({ children, tone = "acid" }: { children: ReactNode; tone?: "acid" | "sage" | "white" }) {
  const bg = tone === "acid" ? "bg-[#E2FF44]" : tone === "sage" ? "bg-[#8B9E87]" : "bg-white";
  return (
    <span
      className={`${bg} inline-flex items-center gap-2 rounded-full border-2 border-[#0E1111] px-3 py-1 font-mono text-[11px] font-bold tracking-widest text-[#0E1111] uppercase shadow-[3px_3px_0px_#0E1111]`}
    >
      {children}
    </span>
  );
}