"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { easeCustom } from "./transitions";

export default function FinalCta() {
  return (
    <section className="relative z-10 py-24 bg-[#000000] border-t border-white/5 overflow-hidden">
      {/* GPU Accelerated background layout overlays */}
      <div className="absolute inset-0 bg-[url('/hero_bg.png')] bg-cover bg-center opacity-10 transform-gpu will-change-transform" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#000000]/80 via-transparent to-[#000000]/80 transform-gpu will-change-transform" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#DC2626]/10 rounded-full blur-[120px] transform-gpu will-change-transform" />

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: easeCustom }}
        className="relative z-10 max-w-3xl mx-auto text-center px-4"
      >
        <h2 className="text-4xl sm:text-5xl md:text-7xl font-heading font-black text-white uppercase tracking-tighter mb-4 leading-none">
          READY TO{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] to-[#FF006E]">
            PLAY?
          </span>
        </h2>
        <p className="text-gray-400 text-base sm:text-lg mb-10">
          Book your station now and experience gaming like never before.
        </p>
        <Link
          href="/booking"
          className="group inline-flex items-center gap-3 px-8 sm:px-12 py-4 sm:py-5 bg-[#DC2626] text-white font-heading font-black uppercase tracking-widest rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(220,38,38,0.5)] hover:shadow-[0_0_60px_rgba(220,38,38,0.8)] text-base sm:text-lg"
        >
          Book Now{" "}
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </section>
  );
}
