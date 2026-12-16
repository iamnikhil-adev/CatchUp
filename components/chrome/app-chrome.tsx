"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ClickSpark from "@/components/reactbits/ClickSpark";
import Noise from "@/components/reactbits/Noise";
import { Logo } from "./logo";

gsap.registerPlugin(ScrollTrigger);

const THEMES = [
  { id: "a", name: "Obsidian Garden", sw: ["#268060", "#d8c8a0", "#ff5b36"] },
  { id: "b", name: "Midnight Cobalt", sw: ["#5470ff", "#e08caa", "#c8ff3e"] },
  { id: "c", name: "Paper & Pine", sw: ["#1e4d3b", "#c8745a", "#2b4bff"] }
];

function Splash({ onDone }: { onDone: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const tl = gsap.timeline({ onComplete: onDone });
    tl.fromTo(el.querySelectorAll("[data-ch]"), { yPercent: 110, rotate: 6 }, { yPercent: 0, rotate: 0, duration: 0.8, ease: "expo.out", stagger: 0.05 })
      .fromTo(el.querySelector("[data-dot]"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(3)" }, "-=0.4")
      .fromTo(el.querySelector("[data-bar]"), { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: "power2.inOut" }, 0.2)
      .to(el.querySelector("[data-inner]"), { opacity: 0, y: -20, duration: 0.35, ease: "power2.in" }, "+=0.15")
      .to(el, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "expo.inOut" }, "-=0.1");
    return () => { tl.kill(); };
  }, [onDone]);
  return (
    <div ref={ref} className="fixed inset-0 z-[100] grid place-items-center bg-bg" style={{ clipPath: "inset(0 0 0% 0)" }}>
      <div data-inner className="flex flex-col items-center gap-6">
        <div className="flex items-baseline font-display text-6xl font-semibold sm:text-8xl">
          {"CatchUp".split("").map((c, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2">
              <span data-ch className="inline-block">{c}</span>
            </span>
          ))}
          <span data-dot className="ml-1 inline-block size-3 rounded-full bg-odd sm:size-4" />
        </div>
        <div className="h-px w-48 overflow-hidden bg-ink/15">
          <div data-bar className="h-full origin-left bg-p2" />
        </div>
        <p className="text-xs uppercase tracking-[0.35em] text-ink/50">Read less. Miss nothing.</p>
      </div>
    </div>
  );
}

function ThemePicker({ theme, setTheme }: { theme: string; setTheme: (t: string) => void }) {
  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-surface/80 p-1.5 shadow-soft backdrop-blur-xl">
      {THEMES.map((t) => (
        <button key={t.id} onClick={() => setTheme(t.id)} aria-pressed={theme === t.id}
          className={`group flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 ${theme === t.id ? "bg-ink text-bg" : "text-ink/70 hover:bg-ink/10"}`}>
          <span className="flex -space-x-1">
            {t.sw.map((c) => <span key={c} className="size-3 rounded-full ring-1 ring-bg" style={{ background: c }} />)}
          </span>
          <span className="hidden sm:inline">{t.name}</span>
        </button>
      ))}
    </div>
  );
}

export function AppChrome({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState("a");
  const [splash, setSplash] = useState(true);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setThemeState(document.documentElement.dataset.theme || "a");
    if (sessionStorage.getItem("cu-splash") && !new URLSearchParams(location.search).has("splash")) setSplash(false);
    else sessionStorage.setItem("cu-splash", "1");
  }, []);

  const setTheme = (t: string) => {
    document.documentElement.dataset.theme = t;
    localStorage.setItem("cu-theme", t);
    document.querySelector<HTMLLinkElement>("link[rel~='icon']")?.setAttribute("href", `/favicons/${t}.svg`);
    setThemeState(t);
  };
  useEffect(() => { document.querySelector<HTMLLinkElement>("link[rel~='icon']")?.setAttribute("href", `/favicons/${theme}.svg`); }, [theme]);

  // Smooth scrolling wired into ScrollTrigger + a scroll progress bar.
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.09 });
    lenis.on("scroll", () => {
      ScrollTrigger.update();
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
    });
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);

  return (
    <ClickSpark sparkColor={["#ff5b36", "#d8c8a0", "#c8ff3e"]} sparkCount={9} sparkRadius={26}>
      <div ref={bar} className="fixed inset-x-0 top-0 z-[90] h-[3px] origin-left scale-x-0 bg-gradient-to-r from-p1 via-p2 to-odd" />
      {splash && <Splash onDone={() => setSplash(false)} />}
      <Noise opacity={0.05} fixed zIndex={40} />
      {children}
      <ThemePicker theme={theme} setTheme={setTheme} />
    </ClickSpark>
  );
}
export { Logo };
