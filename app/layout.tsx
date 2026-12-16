import type { Metadata } from "next";
import {
  Bodoni_Moda,
  Fraunces,
  Instrument_Serif,
  Plus_Jakarta_Sans,
  Quicksand
} from "next/font/google";
import "./globals.css";
import { AppChrome } from "@/components/chrome/app-chrome";

const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--f-bodoni", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--f-fraunces", display: "swap" });
const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--f-instrument", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-jakarta", display: "swap" });
const quicksand = Quicksand({ subsets: ["latin"], variable: "--f-quicksand", display: "swap" });

export const metadata: Metadata = {
  title: "CatchUp: AI Group Chat Summarizer",
  description:
    "Catch up on unread group chats in seconds: decisions, updates and action items, only when you ask."
};

// Runs before paint so the chosen sample theme never flashes.
const themeBoot = `try{var q=new URLSearchParams(location.search).get('theme');var t=q||localStorage.getItem('cu-theme')||'a';if(!/^[abc]$/.test(t))t='a';localStorage.setItem('cu-theme',t);document.documentElement.dataset.theme=t;var l=document.querySelector('link[rel=icon]');}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const fonts = [bodoni, fraunces, instrument, jakarta, quicksand].map((f) => f.variable).join(" ");
  return (
    <html lang="en" data-theme="a" className={fonts} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
      </head>
      <body>
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
