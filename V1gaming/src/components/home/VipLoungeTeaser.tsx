"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { easeCustom } from "./transitions";

export default function VipLoungeTeaser() {
  return (
    <section className="relative z-10 py-24 bg-[#111111] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeCustom }}
          className="w-full lg:w-1/2 space-y-6"
        >
          <div className="inline-block px-4 py-1 rounded-full border border-[#FF006E]/50 bg-[#FF006E]/10 text-[#FF006E] text-xs font-bold uppercase tracking-widest">
            Exclusive Access
          </div>
          <h2 className="text-4xl md:text-6xl font-heading font-black text-white uppercase leading-tight">
            THE VIP <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF006E] to-purple-500">
              LOUNGE
            </span>
          </h2>
          <ul className="space-y-3 font-medium text-gray-300">
            {[
              "Luxuriously upholstered couches",
              "Majestic high-definition projection",
              "Immersive Surround Sound",
              "Private Atmosphere & Custom Catering",
            ].map((item, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex items-center gap-3"
              >
                <span className="text-[#FF006E]">•</span> {item}
              </motion.li>
            ))}
          </ul>
          <div className="pt-4">
            <Link
              href="/lounge"
              className="inline-block px-8 py-4 bg-[#FF006E] text-white font-heading font-bold uppercase tracking-widest rounded-full hover:bg-[#FF006E]/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(255,0,110,0.4)]"
            >
              Discover The Lounge
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: easeCustom, delay: 0.1 }}
          className="w-full lg:w-1/2"
        >
          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_60px_rgba(255,0,110,0.15)]">
            <div className="absolute inset-0 bg-[url('/images/viplounge.webp')] bg-cover bg-center opacity-70 hover:opacity-90 transition-opacity duration-700" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/60 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
