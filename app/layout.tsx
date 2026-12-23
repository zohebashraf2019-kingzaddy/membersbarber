import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { MobileBar } from "@/components/MobileBar";
import { business } from "@/data/business";
import { siteUrl, studioSchema } from "@/lib/site";
import "./globals.css";

const shoulders = localFont({ src: "./fonts/big-shoulders.woff2", variable: "--font-shoulders", weight: "100 900", display: "swap" });
const cormorant = localFont({ src: "./fonts/cormorant.woff2", variable: "--font-cormorant", weight: "300 700", display: "swap", preload: false });
const hanken = localFont({ src: "./fonts/hanken.woff2", variable: "--font-hanken", weight: "100 900", display: "swap" });

export const metadata: Metadata = { metadataBase: new URL(siteUrl), title: business.name, applicationName: business.name };
export const viewport: Viewport = { themeColor: "#080808", viewportFit: "cover" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${shoulders.variable} ${cormorant.variable} ${hanken.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} /></head>
      <body>
        <a href="#main" className="sr-only z-[100] bg-ivory px-5 py-3 text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
        <AnnouncementBar />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <MobileBar />
        <JsonLd data={studioSchema()} />
      </body>
    </html>
  );
}
