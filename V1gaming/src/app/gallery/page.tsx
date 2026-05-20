import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Photo & Media Gallery — Premium Esports & VIP Lounges",
  description:
    "Take a tour inside V1 Gaming Center in Redhills, Chennai. Browse photos of our premium VIP Lounge rooms, high-fidelity PS5 setups, wireless VR headsets, and direct-drive motion simulators.",
  keywords: [
    "V1 Gaming Center gallery",
    "gaming parlor photos Chennai",
    "VIP lounge photos Redhills",
    "esports cafe gallery",
    "V1 Gaming Center setups",
    "PS5 gaming parlor Redhills",
    "VR gaming center images",
    "cockpit racing simulator photos"
  ],
  alternates: { canonical: "/gallery" },
  openGraph: {
    title: "V1 Gaming Center Gallery | Tour our Premium Esports Arena",
    description:
      "See the high-end gaming consoles, immersive VR bays, cockpit simulators, and premium VIP Celebration suites at V1 Gaming Center Chennai.",
    url: "https://www.v1gamingcafe.com/gallery",
  },
};

export default function GalleryPage() {
  return <GalleryClient />;
}
