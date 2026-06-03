"use client";

import dynamic from "next/dynamic";
import Hero from "../components/home/Hero";

const Features = dynamic(() => import("../components/home/Features"), { ssr: true });
const Services = dynamic(() => import("../components/home/Services"), { ssr: true });
const HowItWorks = dynamic(() => import("../components/home/HowItWorks"), { ssr: true });
const TrendingTitles = dynamic(() => import("../components/home/TrendingTitles"), { ssr: true });
const VipLoungeTeaser = dynamic(() => import("../components/home/VipLoungeTeaser"), { ssr: true });
const Faq = dynamic(() => import("../components/home/Faq"), { ssr: true });
const FinalCta = dynamic(() => import("../components/home/FinalCta"), { ssr: true });

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-hidden selection:bg-[#DC2626]/30">
      <Hero />
      <Features />
      <Services />
      <HowItWorks />
      <TrendingTitles />
      <VipLoungeTeaser />
      <Faq />
      <FinalCta />
    </main>
  );
}
