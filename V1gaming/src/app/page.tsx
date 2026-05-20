"use client";

import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import Services from "../components/home/Services";
import HowItWorks from "../components/home/HowItWorks";
import TrendingTitles from "../components/home/TrendingTitles";
import Gallery from "../components/home/Gallery";
import VipLoungeTeaser from "../components/home/VipLoungeTeaser";
import Faq from "../components/home/Faq";
import FinalCta from "../components/home/FinalCta";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-hidden selection:bg-[#DC2626]/30">
      <Hero />
      <Features />
      <Services />
      <HowItWorks />
      <TrendingTitles />
      <Gallery />
      <VipLoungeTeaser />
      <Faq />
      <FinalCta />
    </main>
  );
}
