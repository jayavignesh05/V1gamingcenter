import type { Metadata } from "next";
import LoungeClient from "./LoungeClient";

export const metadata: Metadata = {
  title: "VIP Lounge & Private Gaming Rooms in Redhills, Chennai",
  description:
    "Book V1 Gaming Center's private VIP lounge on Red Hills Road, Chennai. High-end PS5 zones, Majestic high-definition projection, luxuriously upholstered couches, and private party spaces in Redhills.",
  keywords: [
    "VIP gaming lounge Redhills",
    "private gaming room Redhills",
    "celebration gaming lounge Redhills",
    "Celebrations Lounge Chennai Redhills",
    "private PS5 room Redhills",
    "gaming birthday party Redhills",
    "group gaming room Kalpalayam Chennai",
  ],
  alternates: { canonical: "/lounge" },
  openGraph: {
    title: "VIP Lounge & Private Rooms in Redhills | V1 Gaming Center",
    description:
      "Private gaming experience with Majestic high-definition projection, luxuriously upholstered couches & surround sound. Perfect for celebrations & corporate events in Redhills, Chennai.",
    url: "https://www.v1gamingcafe.com/lounge",
  },
};

export default function LoungePage() {
  const loungeSchema = {
    "@context": "https://schema.org",
    "@type": "EntertainmentBusiness",
    "name": "V1 VIP Celebrations Lounge",
    "description": "Private VIP Lounge offering PlayStation 5, OTT screening, and private party packages.",
    "url": "https://www.v1gamingcafe.com/lounge",
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "VIP Lounge Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Private Lounge - PS5 PlayStation"
          },
          "price": "400.00",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Celebrations Lounge"
          },
          "price": "3000.00",
          "priceCurrency": "INR",
          "description": "₹3000 per hour + ₹2000 per additional hour. Suitable for 12 persons."
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "OTT Lounge"
          },
          "price": "3000.00",
          "priceCurrency": "INR",
          "description": "₹3000 per hour + ₹2000 per additional hour. Suitable for 12 persons."
        }
      ]
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(loungeSchema) }}
      />
      <LoungeClient />
    </>
  );
}
