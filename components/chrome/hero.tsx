"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, LayoutDashboard } from "lucide-react";
import Aurora from "@/components/reactbits/Aurora";
import Threads from "@/components/reactbits/Threads";
import SplitText from "@/components/reactbits/SplitText";
import ShinyText from "@/components/reactbits/ShinyText";
import CountUp from "@/components/reactbits/CountUp";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { Logo } from "./logo";
import { useTheme } from "./use-theme";

gsap.registerPlugin(ScrollTrigger);

function Backdrop({ theme }: { theme: string }) {
  if (theme === "a")
    return <Aurora key="a" colorStops={["#1f7a5a", "#d8c8a0", "#ff5b36"]} amplitude={0.8} blend={0.7} speed={0.5} opacity={0.5} />;
  if (theme === "b")
    return <Threads key="b" color="#5470ff" accentColor="#e08caa" amplitude={1.1} distance={0.1} enableMouseInteraction opacity={0.9} />;
  return (
    <div key="c" className="absolute inset-0 overflow-hidden">
      <div className="absolute -left-24 top-10 size-[34rem] animate-floaty rounded-full bg-p1/25 blur-3xl" />
      <div className="absolute right-0 top-40 size-[28rem] animate-floaty rounded-full bg-p2/30 blur-3xl [animation-delay:-3s]" />
      <div className="absolute bottom-0 left-1/2 size-72 rounded-full bg-odd/20 blur-3xl" />
    </div>
  );
}

const STATS = [
  { to: 47, suffix: "", label: "unread, distilled" },
  { to: 12, suffix: " min", label: "saved per catch-up" },
  { to: 0, suffix: "", label: "background reads" }
];

export function Hero({ excluded }: { excluded: number }) {
  const theme = useTheme();
  const wrap = useRef<HTMLElement>(null);

  // Scroll effect: the hero copy drifts and fades as you scroll into the app.
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to("[data-hero-copy]", { yPercent: -18, opacity: 0.1, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to("[data-hero-bg]", { yPercent: 14, scale: 1.08, ease: "none", scrollTrigger: { trigger: wrap.current, start: "top top", end: "bottom top", scrub: true } });
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={wrap} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div data-hero-bg className="absolute inset-0 -z-10"><Backdrop theme={theme} /></div>
      <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-t from-bg to-transparent" />

      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6">
        <Logo />
        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-line px-3 py-1.5 text-xs text-ink/70 sm:block">
            {excluded} direct chat{excluded === 1 ? "" : "s"} excluded
          </span>
          <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition hover:scale-[1.04]">
            <LayoutDashboard className="size-4" /> Dashboard
          </Link>
        </div>
      </nav>

      <div data-hero-copy className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-6 pb-24">
        <ShinyText text="AI group chat summarizer" color="#a9a291" shineColor="#ffffff" speed={3} className="text-xs font-semibold uppercase tracking-[0.35em]" />
        <SplitText text="Forty-seven unread. One calm minute." tag="h1" splitType="words" effect="rise" trigger="load" delay={2400} textAlign="left"
          className="mt-5 max-w-5xl font-display text-5xl font-medium leading-[1.02] sm:text-7xl lg:text-[6.5rem]" />
        <AnimatedContent trigger="mount" delay={0.9} distance={24} blur={6}>
          <p className="mt-8 max-w-xl text-lg leading-8 text-ink/70">
            CatchUp reads only what you ask it to, in the groups that overwhelm you, and hands back the decisions, updates and action items. Nothing runs in the background. Direct messages are never touched.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#workspace" onClick={(e) => { e.preventDefault(); document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group inline-flex items-center gap-3 rounded-full bg-p1 px-7 py-4 font-semibold text-onp1 shadow-soft transition hover:scale-[1.04]">
              Try a catch-up <ArrowDown className="size-4 transition group-hover:translate-y-1" />
            </a>
            <span className="inline-flex items-center gap-2 rounded-full border border-odd/60 px-4 py-2 text-sm text-odd">
              <span className="size-2 animate-pulse rounded-full bg-odd" /> user-triggered only
            </span>
          </div>
        </AnimatedContent>

        <div className="mt-20 grid max-w-3xl grid-cols-3 gap-6 border-t border-line pt-8">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-display text-4xl sm:text-5xl"><CountUp to={s.to} suffix={s.suffix} duration={2} delay={1.4} /></div>
              <div className="mt-1 text-xs uppercase tracking-[0.2em] text-ink/50">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-y border-line bg-bg/60 py-3 backdrop-blur">
        <div className="flex w-max animate-marquee gap-12 whitespace-nowrap text-sm uppercase tracking-[0.3em] text-ink/50">
          {Array.from({ length: 2 }).flatMap((_, k) =>
            ["Key updates", "Decisions", "Action items", "Who said what, only when it matters", "No DMs", "On-device mode (simulated)"].map((t) => (
              <span key={`${k}-${t}`} className="flex items-center gap-12">{t}<span className="size-1.5 rounded-full bg-odd" /></span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
