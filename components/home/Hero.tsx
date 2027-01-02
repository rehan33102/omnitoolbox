import Link from "next/link";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import Button from "@/components/ui/Button";
import DownloadAppButton from "./DownloadAppButton";

const MARQUEE_ITEMS = [
  "AI Prompt Studio",
  "Image Converter",
  "Background Remover",
  "AI Voice Studio",
  "QR Generator",
  "PDF Merger",
  "Fancy Text",
  "Hashtag Finder",
  "Unit Converter",
  "BMI Calculator",
];

export default function Hero({ toolCount }: { toolCount: number }) {
  return (
    <section className="relative overflow-hidden">
      {/* Warm premium glow field — radial-gradient blobs (no blur filter: blur repaints every scroll frame on phones) */}
      <div className="absolute inset-0 -z-10" aria-hidden>
        <div className="absolute inset-0 bg-orange-50 dark:bg-ink-950" />
        <div className="absolute -top-48 left-[8%] h-[420px] w-[420px] rounded-full animate-glow-drift" style={{ background: "radial-gradient(circle, rgba(255,122,26,0.30) 0%, rgba(255,122,26,0.13) 45%, transparent 70%)" }} />
        <div className="absolute -top-24 right-[4%] h-[380px] w-[380px] rounded-full animate-glow-drift [animation-delay:-4s]" style={{ background: "radial-gradient(circle, rgba(255,45,120,0.26) 0%, rgba(255,45,120,0.11) 45%, transparent 70%)" }} />
        <div className="absolute top-40 left-1/2 -translate-x-1/2 h-[300px] w-[700px] rounded-full" style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.20) 0%, rgba(124,58,237,0.08) 45%, transparent 70%)" }} />
        {/* faint grid texture */}
        <div
          className="absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 90% 70% at 50% 20%, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse 90% 70% at 50% 20%, black 30%, transparent 75%)",
          }}
        />
      </div>

      <div className="container pt-14 pb-10 md:pt-24 md:pb-14 text-center relative">
        {/* Magazine eyebrow */}
        <p className="eyebrow justify-center mb-6 animate-fade-up">
          <Sparkles size={12} className="text-ember-400" />
          {toolCount}+ professional tools
        </p>

        {/* Giant condensed editorial headline — animated glow fun */}
        <h1 className="font-condensed uppercase leading-[0.92] tracking-tight text-[17vw] sm:text-7xl md:text-8xl lg:text-[7.5rem] select-none">
          <span className="block overflow-hidden">
            <span className="block animate-hero-line text-animated-soft text-glow-wrap text-fun-hover">Every tool</span>
          </span>
          <span className="block overflow-hidden">
            <span className="block animate-hero-line [animation-delay:120ms] text-animated-soft text-glow-wrap text-fun-hover">
              you need<span className="text-ember-500">.</span>
            </span>
          </span>
          <span className="block overflow-hidden">
            <span className="block animate-hero-line [animation-delay:240ms]">
              <span className="text-animated text-glow-wrap text-fun-hover">One toolbox.</span>
            </span>
          </span>
        </h1>

        <p
          className="mt-6 text-zinc-600 dark:text-zinc-400 text-base md:text-lg max-w-2xl mx-auto animate-fade-up [animation-delay:360ms]"
        >
          Convert images, generate voiceovers, craft prompts, and more.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 animate-fade-up [animation-delay:480ms]">
          <Link href="#tools">
            <Button size="lg" className="!bg-gradient-to-r !from-ember-500 !to-magent-500 hover:!shadow-glow-warm !border-0">
              <Zap size={17} /> Explore tools <ArrowRight size={17} />
            </Button>
          </Link>
          <DownloadAppButton />
        </div>
      </div>

      {/* Premium marquee strip */}
      <div className="relative border-y border-black/10 dark:border-white/10 bg-white/60 dark:bg-black/40 py-3.5 overflow-hidden" aria-hidden>
        <div className="marquee-track gap-10 text-sm font-display font-semibold uppercase tracking-[0.25em] text-zinc-500">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              <span className="hover:text-ember-400 transition-colors">{item}</span>
              <span className="text-ember-500/60" aria-hidden>•</span>
            </span>
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-orange-50 dark:from-orange-50 dark:from-ink-950 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-orange-50 dark:from-orange-50 dark:from-ink-950 to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
