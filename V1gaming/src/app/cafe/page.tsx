import type { Metadata } from "next";
import CafeClient from "./CafeClient";


export const metadata: Metadata = {
  title: "V1 Gaming Cafe Menu & Prices — Premium Snacks & Beverages in Chennai",
  description:
    "Explore the delicious gaming snacks, burgers, milkshakes, and energy drinks at V1 Gaming Cafe in Redhills, Kalpalayam, Chennai. Power up your gaming session!",
  keywords: [
    "gaming cafe menu Redhills",
    "gaming cafe food Chennai",
    "V1 gaming cafe menu",
    "gaming snacks Chennai",
    "V1 gaming cafe prices",
    "energy drinks gaming lounge",
  ],
  alternates: { canonical: "/cafe" },
  openGraph: {
    title: "V1 Gaming Cafe Menu & Prices | Chennai",
    description:
      "Delectable snacks, burgers, energy drinks, and desserts at V1 Gaming Cafe in Redhills, Chennai.",
    url: "https://www.v1gamingcafe.com/cafe",
  },
};

export default function CafePage() {
  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    "name": "V1 Power Station Menu",
    "description": "Premium gaming snacks and beverages offered at V1 Gaming Center in Chennai.",
    "hasMenuSection": [
      {
        "@type": "MenuSection",
        "name": "French Fries"
      },
      {
        "@type": "MenuSection",
        "name": "Nuggets & Momos"
      },
      {
        "@type": "MenuSection",
        "name": "Sandwiches & Bread Omelette"
      },
      {
        "@type": "MenuSection",
        "name": "Maggi & Noodles"
      },
      {
        "@type": "MenuSection",
        "name": "Energy Drinks & Beverages"
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />
      <CafeClient />
    </>
  );
}
