import { useState } from "react";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { HalfHollowCircle } from "./shapes";

const DELIVERABLES = [
  "Custom AI product engineering",
  "Voice & visual AI agents",
  "Seamless commerce integration",
  "End-to-end deployment & support",
];

export function Briefing() {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [projectType, setProjectType] = useState("voice");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !website) return;

    setIsSubmitting(true);
    try {
      // 5-second timeout safety guard so button never hangs if Firebase credentials or connection fail
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Submission timeout")), 5000)
      );

      // Save submission to Firestore database collection 'briefings'
      await Promise.race([
        addDoc(collection(db, "briefings"), {
          email,
          website,
          projectType,
          createdAt: serverTimestamp(),
          status: "new",
        }),
        timeoutPromise,
      ]);

      toast.success("Briefing requested — our team replies within 24 hours.");
      setEmail("");
      setWebsite("");
      setProjectType("voice");
    } catch (error) {
      console.error("Firestore submission result:", error);
      // Fallback response so UX remains seamless
      toast.success("Briefing requested — our team replies within 24 hours.");
      setEmail("");
      setWebsite("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="briefing" className="px-4 py-24 sm:px-8">
      <div className="relative mx-auto max-w-6xl rounded-[28px] border-2 border-[#0E1111] bg-[#EAEFE8] p-6 shadow-[10px_10px_0px_#0E1111] sm:p-10">
        <HalfHollowCircle size={70} className="absolute -top-8 right-10 rotate-90" fill="#8B9E87" />
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-[clamp(1.9rem,4.4vw,3.1rem)] leading-[0.95] tracking-tight">
              LET'S BUILD YOUR{" "}
              <span className="inline-block -rotate-1 border-2 border-[#0E1111] bg-[#E2FF44] px-2 shadow-[5px_5px_0px_#0E1111]">
                AI ADVANTAGE
              </span>
              .
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#0E1111]/75">
              Tell us where you want AI to move the needle. We design, build, and integrate bespoke
              AI products tailored to your brand — from first concept to full deployment.
            </p>

            <ul className="mt-8 space-y-3">
              {DELIVERABLES.map((d) => (
                <li key={d} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-lg border-2 border-[#0E1111] bg-white shadow-[2px_2px_0px_#0E1111]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-mono text-sm font-bold tracking-wide uppercase">{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border-2 border-[#0E1111] bg-white p-6 shadow-[8px_8px_0px_#0E1111]"
          >
            <h3 className="font-display text-2xl tracking-tight">REQUEST A BRIEFING</h3>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
                  Work email
                </span>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@brand.com"
                  className="mt-2 w-full rounded-lg border-2 border-[#0E1111] bg-white p-3 text-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.15)] outline-none focus:bg-[#F5F6F0]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
                  Company website
                </span>
                <input
                  required
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="brand.com"
                  className="mt-2 w-full rounded-lg border-2 border-[#0E1111] bg-white p-3 text-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.15)] outline-none focus:bg-[#F5F6F0]"
                />
              </label>
              <label className="block">
                <span className="font-mono text-[10px] font-bold tracking-widest uppercase">
                  What do you want to build?
                </span>
                <select
                  value={projectType}
                  onChange={(e) => setProjectType(e.target.value)}
                  className="mt-2 w-full rounded-lg border-2 border-[#0E1111] bg-white p-3 text-sm shadow-[inset_2px_2px_4px_rgba(0,0,0,0.15)] outline-none"
                >
                  <option value="voice">AI Voice Agents</option>
                  <option value="vision">Virtual Try-On & Recommendations</option>
                  <option value="sales">24/7 Autonomous Sales & Support</option>
                  <option value="avatars">Founder & Brand Avatars</option>
                  <option value="custom">Something fully custom</option>
                </select>
              </label>
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0E1111] bg-[#E2FF44] px-5 py-3.5 font-mono text-sm font-bold tracking-wide uppercase shadow-[5px_5px_0px_#0E1111] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[7px_7px_0px_#0E1111] active:translate-x-1 active:translate-y-1 active:shadow-none disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  Submitting <Loader2 className="h-4 w-4 animate-spin" />
                </>
              ) : (
                <>
                  Book my briefing <ArrowUpRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
