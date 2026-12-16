"use client";

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ClickSpark from "@/components/reactbits/ClickSpark";
import Noise from "@/components/reactbits/Noise";
import { Logo } from "./logo";

gsap.registerPlugin(ScrollTrigger);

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

export function AppChrome({ children }: { children: React.ReactNode }) {
  const [splash, setSplash] = useState(true);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem("cu-splash") && !new URLSearchParams(location.search).has("splash")) setSplash(false);
    else sessionStorage.setItem("cu-splash", "1");
  }, []);

  // Footer button re-triggers the splash so it can be viewed on demand.
  useEffect(() => {
    const replay = () => { window.scrollTo(0, 0); setSplash(true); };
    window.addEventListener("catchup:replay-splash", replay);
    return () => window.removeEventListener("catchup:replay-splash", replay);
  }, []);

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
    </ClickSpark>
  );
}
export { Logo };
