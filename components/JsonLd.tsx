import { business, contact, services } from "@/data";

export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": `${contact.siteUrl}/#business`,
    name: business.name,
    description: business.description,
    url: contact.siteUrl,
    telephone: contact.phone,
    logo: `${contact.siteUrl}/icons/512`,
    image: `${contact.siteUrl}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: business.city,
      addressRegion: business.region,
      postalCode: business.postalCode,
      addressCountry: "IN",
    },
    areaServed: { "@type": "City", name: business.city },
    openingHours: business.openingHours,
    ...(business.socials.length > 0 && { sameAs: business.socials }),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.desc },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}