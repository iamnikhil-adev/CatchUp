"use client";

import { Github, Instagram, Linkedin, Mail, RotateCcw } from "lucide-react";
import ShinyText from "@/components/reactbits/ShinyText";
import SplitText from "@/components/reactbits/SplitText";
import { Logo } from "./logo";

const LINKS = [
  { href: "https://www.linkedin.com/in/nikhil-chandwani/", label: "LinkedIn", Icon: Linkedin },
  { href: "https://www.instagram.com/i.am.nikhil._/", label: "Instagram", Icon: Instagram },
  { href: "mailto:chandwani.n.m@gmail.com", label: "Email", Icon: Mail },
  { href: "https://github.com/iamnikhil-adev", label: "GitHub", Icon: Github }
];

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line pt-12">
      <div className="flex flex-col items-center gap-8 text-center">
        <Logo size={36} />
        <SplitText text="Read less. Miss nothing." tag="p" splitType="chars" effect="rise" trigger="view" textAlign="center" className="font-display text-4xl sm:text-5xl" />

        <ul className="flex flex-wrap items-center justify-center gap-3">
          {LINKS.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-4 py-2 text-sm text-ink/80 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-odd hover:text-ink"
              >
                <Icon className="size-4 transition group-hover:text-odd" />
                {label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("catchup:replay-splash"))}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-ink/50 transition hover:text-ink"
        >
          <RotateCcw className="size-3.5" /> Replay splash
        </button>

        <p className="flex items-center gap-2 text-sm text-ink/60">
          Built by
          <a
            href="https://github.com/iamnikhil-adev"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative font-display text-lg"
          >
            <ShinyText text="Nikhil Chandwani" color="#d8c8a0" shineColor="#ff5b36" speed={2.5} />
            <span className="absolute -bottom-0.5 left-0 h-px w-full origin-left scale-x-0 bg-odd transition-transform duration-500 ease-out group-hover:scale-x-100" />
          </a>
        </p>
        <p className="pb-10 text-[11px] uppercase tracking-[0.3em] text-ink/40">© {new Date().getFullYear()} · MIT License</p>
      </div>
    </footer>
  );
}
