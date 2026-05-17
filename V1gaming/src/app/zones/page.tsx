import type { Metadata } from "next";
import GamingZonesClient from "./GamingZonesClient";

export const metadata: Metadata = {
  title: "Gaming Zones in Redhills — PS5, VR, & Racing Simulations",
  description:
    "Explore V1 Gaming Center's premium arenas in Redhills, Chennai: high-performance PS5 zones, VR headsets, full-motion simulation racing, celebrations suites, and live OTT lounges.",
  keywords: [
    "gaming zone Redhills",
    "PS5 gaming arena Redhills",
    "VR gaming zone Redhills",
    "simulation racing Redhills",
    "gaming zones Kalpalayam Chennai",
    "esports arena Redhills",
    "celebrations lounge Redhills birthday party",
    "OTT lounge Chennai live sports",
    "private theater screening Redhills"
  ],
  alternates: { canonical: "/zones" },
  openGraph: {
    title: "Gaming Zones in Redhills | V1 Gaming Center",
    description:
      "High-end PS5, VR & Simulation racing arenas. Experience the best gaming parlor near Redhills, Chennai.",
    url: "https://www.v1gamingcafe.com/zones",
  },
};

export default function GamingZonesPage() {
  return <GamingZonesClient />;
}
