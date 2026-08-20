import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { TickerBar } from "@/components/landing/ticker-bar";
import { FeatureStack } from "@/components/landing/feature-stack";
import { TechGrid } from "@/components/landing/tech-grid";
import { Briefing } from "@/components/landing/briefing";
import { Footer } from "@/components/landing/footer";

const title = "Dharma Angels AI | Enterprise AI Products for High-Growth Brands";
const description =
  "We design, build, and integrate bespoke AI products for ambitious brands — voice agents, virtual try-on, autonomous sales and founder avatars.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="grain min-h-screen bg-[#F5F6F0] text-[#0E1111]">
      <div className="pointer-events-none fixed inset-0 z-40 border-8 border-[#0E1111]" />
      <Navbar />
      <main>
        <Hero />
        <TickerBar />
        <FeatureStack />
        <TechGrid />
        <Briefing />
      </main>
      <Footer />
      <Toaster />
    </div>
  );
}
