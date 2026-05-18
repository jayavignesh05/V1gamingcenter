"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fadeIn, fadeUp } from "./transitions";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      <motion.div
        {...fadeIn(0)}
        className="absolute inset-0 z-0 bg-[#000000]"
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#DC2626]/10 rounded-full blur-[120px] transform-gpu will-change-transform" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#00D4FF]/10 rounded-full blur-[120px] transform-gpu will-change-transform" />
        <div className="absolute inset-0 bg-[url('/hero_bg.png')] bg-cover bg-center opacity-25 mix-blend-luminosity" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#000000]/70 to-[#000000]" />
      </motion.div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
        <motion.div
          {...fadeUp(0.1)}
          className="mb-5 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#DC2626]/40 bg-[#DC2626]/10 text-[#DC2626] text-xs font-bold uppercase tracking-widest"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#DC2626] animate-pulse" />
          Chennai&apos;s #1 Esports Lounge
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
          The Ultimate Premium Esports Lounge in Chennai.
        </motion.p>
        <motion.div {...fadeUp(0.6)}>
          <Link
            href="/booking"
            className="group relative inline-flex items-center justify-center px-10 py-5 font-heading font-bold text-white bg-[#DC2626] rounded-full transition-all hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(220,38,38,0.5)] hover:shadow-[0_0_50px_rgba(220,38,38,0.8)] uppercase tracking-widest text-lg"
          >
            {/* White hover flare (clipped inside the button) */}
            <div className="absolute inset-0 overflow-hidden rounded-full pointer-events-none">
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-[400px] group-hover:h-[400px] opacity-10" />
            </div>

            {/* ── Flying Joystick IMAGES (Unclipped) ── */}
            {/* Image 1 - Top Left */}
            <img
              src="/images/joystick.webp"
              alt="joystick"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-0 transition-all duration-500 ease-out group-hover:-translate-y-16 group-hover:-translate-x-24 group-hover:-rotate-12 group-hover:opacity-100 pointer-events-none drop-shadow-[0_0_15px_rgba(255,255,255,0.6)]"
            />

            {/* Image 2 - Top Right */}
            <img
              src="/images/joystick.webp"
              alt="joystick"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 opacity-0 transition-all duration-700 ease-out group-hover:-translate-y-20 group-hover:translate-x-20 group-hover:rotate-45 group-hover:opacity-100 pointer-events-none drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]"
            />

            {/* Image 3 - Bottom Left */}
            <img
              src="/images/joystick.webp"
              alt="joystick"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-7 h-7 opacity-0 transition-all duration-400 ease-out group-hover:translate-y-10 group-hover:-translate-x-20 group-hover:-rotate-45 group-hover:opacity-100 pointer-events-none drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]"
            />

            {/* Button Text */}
            <span className="relative z-10 flex items-center gap-3">
              BOOK YOUR STATION{" "}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>
        </motion.div>

        {/* scroll indicator */}
        <motion.div
          {...fadeIn(1.2)}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-gray-600 text-xs uppercase tracking-widest font-medium">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-white/40" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
