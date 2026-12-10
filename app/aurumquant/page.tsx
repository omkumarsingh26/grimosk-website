import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/anim/reveal";

const APP_URL = "https://aurumquant.streamlit.app";

export const metadata: Metadata = {
  title: "AurumQuant",
  description:
    "AurumQuant — XAU/USD decision support system by GRIMOSK. Team access only.",
  // Internal tool: keep it out of search results.
  robots: { index: false, follow: false },
};

export default function AurumQuantPage() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="container relative mx-auto px-4 md:px-6">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 text-sm font-bold uppercase tracking-[0.12em] text-[#1f4e9c]">
            <span className="h-2 w-2 rounded-full bg-[#2e5aac]" />
            Team DSS
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-4 max-w-3xl text-4xl sm:text-5xl font-medium tracking-[-0.02em] text-foreground">
            AurumQuant <span className="text-accent">XAU/USD</span> decision
            support
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground/70">
            Live signals, regime detection and backtesting for gold. Sign in
            with the team password below.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1f4e9c] hover:underline"
          >
            Open full screen <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <div className="mt-8 overflow-hidden rounded-2xl border border-foreground/10 bg-[#0e1117] shadow-xl">
          <iframe
            src={`${APP_URL}/?embed=true`}
            title="AurumQuant"
            className="block h-[80vh] min-h-[640px] w-full"
            allow="autoplay; clipboard-write"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
