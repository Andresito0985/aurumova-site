import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import StickyMobileCTA from "@/components/layout/StickyMobileCTA";
import JsonLd from "@/components/JsonLd";
import AnalyticsScripts from "@/components/analytics/AnalyticsScripts";
import ConversionTracker from "@/components/analytics/ConversionTracker";
import SiteLockScreen from "@/components/SiteLockScreen";
import { siteConfig } from "@/content/site";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | Aurum Nova`,
  },
  description: siteConfig.description,
  keywords: [
    "seguimiento clínico Arecibo",
    "optimización clínica Arecibo",
    "optimización metabólica Arecibo",
    "depilación láser diodo Arecibo",
    "láser diodo Puerto Rico",
    "facial profundo Arecibo",
    "clínica privada Arecibo",
    "Aurum Nova Wellness Clinic",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    creator: siteConfig.instagram,
  },
  robots: {
    index: process.env.VERCEL_ENV === "production",
    follow: process.env.VERCEL_ENV === "production",
    googleBot: {
      index: process.env.VERCEL_ENV === "production",
      follow: process.env.VERCEL_ENV === "production",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteLocked = process.env.NEXT_PUBLIC_SITE_LOCKED === "true";

  return (
    <html lang="es-PR" className={`${geistSans.variable} ${newsreader.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-[#F7F5F0] text-[#171717]">
        <a
          href="#contenido-principal"
          className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-md bg-[#171717] px-4 py-3 text-sm font-semibold text-white shadow-lg transition-transform focus:translate-y-0 focus:outline-none focus:ring-2 focus:ring-[#B99B55] focus:ring-offset-2"
        >
          Ir al contenido principal
        </a>
        <AnalyticsScripts />
        <ConversionTracker />
        <JsonLd />
        {siteLocked ? (
          <main id="contenido-principal" tabIndex={-1} className="flex-1">
            <SiteLockScreen />
          </main>
        ) : (
          <>
            <Header />
            <main id="contenido-principal" tabIndex={-1} className="flex-1">
              {children}
            </main>
            <Footer />
            <WhatsAppFloat />
            <StickyMobileCTA />
          </>
        )}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
