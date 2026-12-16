import type { Metadata } from "next";
import { Bodoni_Moda, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AppChrome } from "@/components/chrome/app-chrome";

const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--f-bodoni", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-jakarta", display: "swap" });

export const metadata: Metadata = {
  title: "CatchUp: AI Group Chat Summarizer",
  description:
    "Catch up on unread group chats in seconds: decisions, updates and action items, only when you ask."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const fonts = [bodoni, jakarta].map((f) => f.variable).join(" ");
  return (
    <html lang="en" className={fonts} suppressHydrationWarning>
      <body>
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
