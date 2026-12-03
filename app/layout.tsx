import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { brand } from "@/lib/site-content";
import "./globals.css";

/* Inter with the optical-size axis approximates the reference's Inter Display
   at large sizes (font-optical-sizing: auto picks the display cut). */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

/* Instrument Serif — the reference's logo face (OFL licensed). */
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: `${brand.name} — ${brand.line}`, template: `%s — ${brand.name}` },
  description: brand.statement,
};

export const viewport: Viewport = {
  themeColor: "#110f0e",
};

/* Runs before first paint: enables motion pre-states only for users without
   a reduced-motion preference, and records whether the intro already played. */
const preludeScript = `(function(){try{var d=document.documentElement;if(window.matchMedia('(prefers-reduced-motion: no-preference)').matches){d.classList.add('motion')}if(sessionStorage.getItem('aura-intro-seen')){d.dataset.intro='seen'}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${instrumentSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preludeScript }} />
      </head>
      <body className="bg-ink text-bone">
        <a href="#main" className="sr-only-focusable rounded-full bg-bone px-5 py-3 text-ink type-label">
          Skip to content
        </a>
        <Navigation />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
