import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@/components/analytics";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { DESCRIPTION, SITE_URL, TAGLINE } from "@/data/site";
import "./globals.css";

// Kept in the repo so a build needs no network. Latin subsets from Google Fonts; licences sit beside them.
const b612 = localFont({
  src: [
    { path: "../fonts/b612-400.woff2", weight: "400" },
    { path: "../fonts/b612-700.woff2", weight: "700" },
  ],
  variable: "--font-b612",
  display: "swap",
});
// B612 has its own mono, but it sets "./dist" and "https://" with gaps, which misleads in a command.
const mono = localFont({ src: "../fonts/overpass-mono-400-700.woff2", weight: "400 700", variable: "--font-mono", display: "swap", adjustFontFallback: false });

const images = [{ url: "/images/og-image.png", width: 1200, height: 630, alt: `VoidForge. ${TAGLINE}.` }];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { template: "%s | VoidForge", default: `VoidForge: ${TAGLINE.toLowerCase()}` },
  description: DESCRIPTION,
  openGraph: { type: "website", locale: "en_US", siteName: "VoidForge", images },
  twitter: { card: "summary_large_image", images },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffc91f" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1c16" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${b612.variable} ${mono.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to the content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
