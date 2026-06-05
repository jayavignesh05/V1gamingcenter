import type { Metadata } from "next";
import { Suspense } from "react";
import Reservation from "@/components/Reservation/Reservation";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Book Your Gaming Station in Redhills — V1 Gaming Cafe",
  description:
    "Reserve your premium gaming slots at V1 Gaming Cafe, Redhills, Chennai. Instantly book PS5 zones, virtual reality, simulation racing rigs, and VIP celebration suites.",
  keywords: [
    "book gaming station Redhills",
    "gaming cafe Redhills booking",
    "PS5 slot booking Redhills",
    "VR gaming booking Redhills",
    "online gaming booking Chennai Redhills",
    "reserve gaming lounge Redhills",
    "birthday party lounge Redhills booking",
    "private movie screening Redhills cafe",
    "celebrations lounge booking V1"
  ],
  alternates: { canonical: "/booking" },
  openGraph: {
    title: "Book Your Gaming Station in Redhills | V1 Gaming Cafe",
    description:
      "Online booking for PS5, VR, Simulation & VIP Lounge gaming sessions at V1 Gaming Cafe, Kalpalayam, Redhills, Chennai.",
    url: "https://www.v1gamingcafe.com/booking",
  },
};

export default function Booking() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto selection:bg-[#DC2626]/30">
      <Script
        src="https://unpkg.com/@lottiefiles/lottie-player@latest/dist/lottie-player.js"
        strategy="lazyOnload"
      />
      <div className="text-center mb-8 relative z-10">
        <h1 className="text-4xl md:text-5xl font-heading font-black mb-3 uppercase text-white drop-shadow-[0_0_20px_rgba(220,38,38,0.2)]">
          RESERVE YOUR <span className="text-[#DC2626]">STATION</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto font-medium text-sm">
          Select your zone, date, and preferred time slot below.
        </p>
      </div>
      <Suspense fallback={null}>
        <Reservation />
      </Suspense>
    </main>
  );
}

