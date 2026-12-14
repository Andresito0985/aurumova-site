import { existsSync } from "node:fs";
import { siteConfig } from "@/content/site";

interface JsonLdScriptProps {
  data: unknown;
  id?: string;
}

export function JsonLdScript({ data, id }: JsonLdScriptProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

const brandLogoPath = "/brand/aurum-nova-logo-transparent-4096.png";
const brandLogoUrl = existsSync(`${process.cwd()}/public${brandLogoPath}`)
  ? `${siteConfig.url}${brandLogoPath}`
  : undefined;

export default function JsonLd() {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    ...(siteConfig.legalName ? { legalName: siteConfig.legalName } : {}),
    url: siteConfig.url,
    ...(brandLogoUrl ? { logo: brandLogoUrl } : {}),
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: `+${siteConfig.callNumber}`,
        contactType: "customer service",
        areaServed: "PR",
        availableLanguage: ["Spanish", "English"],
      },
    ],
    sameAs: [siteConfig.instagramUrl],
  };

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: `+${siteConfig.callNumber}`,
    email: siteConfig.email,
    ...(brandLogoUrl ? { image: brandLogoUrl } : {}),
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressShort,
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.zip,
      addressCountry: siteConfig.country,
    },
    ...(siteConfig.coordinates ? { geo: siteConfig.coordinates } : {}),
    ...(siteConfig.hours ? { openingHoursSpecification: siteConfig.hours } : {}),
    sameAs: [siteConfig.instagramUrl],
    hasMap: siteConfig.mapsUrl,
    areaServed: [
      { "@type": "City", name: "Arecibo" },
      { "@type": "AdministrativeArea", name: "Norte de Puerto Rico" },
    ],
    makesOffer: siteConfig.activeServices.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.label,
        areaServed: "Arecibo, Puerto Rico",
      },
      url: `${siteConfig.url}${service.href}`,
    })),
  };

  return (
    <>
      <JsonLdScript id="organization-json-ld" data={organization} />
      <JsonLdScript id="business-json-ld" data={localBusiness} />
    </>
  );
}
