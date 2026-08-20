const ITEMS = [
  "CUSTOM AI PRODUCT ENGINEERING",
  "VOICE · VISION · AUTOMATION",
  "SEAMLESS COMMERCE INTEGRATION",
  "BUILT FOR HIGH-GROWTH BRANDS",
  "END-TO-END DEPLOYMENT",
];

export function TickerBar() {
  const row = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y-2 border-[#0E1111] bg-[#8B9E87] py-3">
      <div className="marquee-track flex w-max items-center gap-6 whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-6">
            <span className="font-display text-sm tracking-tight sm:text-base">{item}</span>
            <span className="text-lg text-[#E2FF44]">★</span>
          </span>
        ))}
      </div>
    </div>
  );
}
