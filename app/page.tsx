import type { Metadata } from "next";
import HomeHeroPremium from "@/components/sections/HomeHeroPremium";
import HomeTrustStrip from "@/components/sections/HomeTrustStrip";
import HomeServicesOverview from "@/components/sections/HomeServicesOverview";
import HomeMethodSection from "@/components/sections/HomeMethodSection";
import TeamSection from "@/components/sections/TeamSection";
import HomeFinalDetails from "@/components/sections/HomeFinalDetails";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: {
    absolute: "Aurum Nova Wellness Clinic | Seguimiento y optimización clínica",
  },
  description: siteConfig.description,
  keywords: [
    "seguimiento clínico Arecibo",
    "optimización clínica Arecibo",
    "optimización metabólica Arecibo",
    "depilación láser diodo Arecibo",
    "facial profundo Arecibo",
    "Aurum Nova Wellness Clinic",
  ],
  alternates: { canonical: siteConfig.url },
  openGraph: {
    title: "Aurum Nova Wellness Clinic | Seguimiento y optimización clínica",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: siteConfig.ogLocale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aurum Nova Wellness Clinic | Seguimiento y optimización clínica",
    description: siteConfig.description,
  },
};

/**
 * Home — Phase 2 architecture:
 * hero, trust strip, services, method, team, compact final details.
 */
export default function HomePage() {
  return (
    <>
      <HomeHeroPremium />
      <HomeTrustStrip />
      <HomeServicesOverview />
      <HomeMethodSection />
      <TeamSection />
      <HomeFinalDetails />
    </>
  );
}
