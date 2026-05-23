"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { fadeIn, fadeUp } from "./transitions";
import GradientBlinds from "./GradientBlinds";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      <motion.div {...fadeIn(0)} className="absolute inset-0 z-0 bg-[#000000]">
        <div className="absolute inset-0 z-0 opacity-95">
          <GradientBlinds
            gradientColors={["#DC2626", "#FF006E"]}
            angle={20}
            noise={0.35}
            blindCount={20}
            blindMinWidth={70}
            mouseDampening={0.15}
            mirrorGradient={true}
            spotlightRadius={0.5}
            spotlightSoftness={0.8}
            spotlightOpacity={1}
            distortAmount={0.15}
            shineDirection="left"
            mixBlendMode="screen"
          />
        </div>
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#DC2626]/10 rounded-full blur-[120px] transform-gpu will-change-transform pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00D4FF]/10 rounded-full blur-[120px] transform-gpu will-change-transform pointer-events-none" />
        <div className="absolute inset-0 bg-[url('/hero_bg.png')] bg-cover bg-center opacity-15 mix-blend-luminosity pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000000]/70 to-[#000000] pointer-events-none" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          {...fadeUp(0.1)}
          className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] text-xs font-bold uppercase tracking-widest"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-pulse" />
          Chennai&apos;s #1 ultimate battleground for gamers.
        </motion.div>

        <motion.h1
          {...fadeUp(0.25)}
          className="text-[2.5rem] leading-[0.9] xs:text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-heading font-black tracking-tighter mb-5 text-white drop-shadow-[0_0_30px_rgba(255,255,255,0.2)] uppercase px-2"
        >
          LEVEL UP <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] via-[#FF4444] to-[#FF006E]">
            YOUR GAME
          </span>
        </motion.h1>

        <motion.p
          {...fadeUp(0.45)}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto font-medium tracking-wide"
        >
          Chennai&apos;s Premier Destination for Esports Excellence
        </motion.p>
        <motion.div {...fadeUp(0.6)}>
          <Link
            href="/booking"
            className="group relative inline-flex items-center justify-center px-10 py-5 font-heading font-bold text-white bg-[#DC2626] rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:shadow-[0_0_50px_rgba(220,38,38,0.8)] uppercase tracking-widest text-lg"
          >
            <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-[400px] group-hover:h-[400px] opacity-10" />
            </div>

            <Image
              src="/images/joystick.webp"
              alt="joystick"
              width={32}
              height={32}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-0 transition-all duration-500 ease-out group-hover:-translate-y-16 group-hover:-translate-x-24 group-hover:-rotate-12 group-hover:opacity-100 pointer-events-none drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]"
            />

            <Image
              src="/images/joystick.webp"
              alt="joystick"
              width={40}
              height={40}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 opacity-0 transition-all duration-700 ease-out group-hover:-translate-y-20 group-hover:translate-x-20 group-hover:rotate-45 group-hover:opacity-100 pointer-events-none drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]"
            />

            <Image
              src="/images/joystick.webp"
              alt="joystick"
              width={28}
              height={28}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 opacity-0 transition-all duration-400 ease-out group-hover:translate-y-10 group-hover:-translate-x-20 group-hover:-rotate-45 group-hover:opacity-100 pointer-events-none drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]"
            />

            <span className="relative z-10 flex items-center gap-3">
              BOOK YOUR STATION{" "}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
