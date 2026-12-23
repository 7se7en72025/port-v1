import type { Metadata, Viewport } from "next";
import { Dela_Gothic_One, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Footer, Nav } from "@/components/site";
import { siteConfig } from "@/data/siteConfig";
import "./globals.css";

const display = Dela_Gothic_One({ weight: "400", subsets: ["latin"], variable: "--display" });
const text = Instrument_Sans({ subsets: ["latin"], variable: "--text" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--mono" });

const description =
  "I’m Raiyyan, a student at BITS Pilani. I contribute to LLVM and Kyverno and design apps for Oasis and APOGEE.";

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-v1-mocha-three.vercel.app"),
  title: { default: "NSA Raiyyan", template: "%s | NSA Raiyyan" },
  description,
  openGraph: {
    title: "NSA Raiyyan",
    description,
    type: "website",
    locale: "en_IN",
    images: [{ url: "/hero/oasis-scene.webp", width: 1920, height: 907 }],
  },
};

export const viewport: Viewport = { themeColor: "#1d0c2e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={siteConfig.locale} className={`${display.variable} ${text.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        {/* These scripts only exist on Vercel. */}
        {process.env.VERCEL && <><Analytics /><SpeedInsights /></>}
      </body>
    </html>
  );
}
