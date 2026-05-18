"use client";

import React from "react";
import { motion } from "framer-motion";
import { Monitor, Wifi, Users, Star } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: <Monitor className="w-7 h-7 text-[#00D4FF]" />,
      title: "Premium Displays",
      desc: "4K OLED & HDR screens on every station for crystal-clear visuals.",
      color: "#00D4FF",
    },
    {
      icon: <Wifi className="w-7 h-7 text-[#DC2626]" />,
      title: "High-Speed Internet",
      desc: "Dedicated fiber connection — zero lag, zero excuses.",
      color: "#DC2626",
    },
    {
      icon: <Users className="w-7 h-7 text-[#FF006E]" />,
      title: "Group Bookings",
      desc: "Private rooms for parties, corporate events, and LAN nights.",
      color: "#FF006E",
    },
    {
      icon: <Star className="w-7 h-7 text-[#FFD700]" />,
      title: "Premium Gear",
      desc: "DualSense controllers, racing wheels, VR headsets — all included.",
      color: "#FFD700",
    },
  ];

  return (
    <section className="relative z-10 py-20 bg-[#000000]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-4 text-white uppercase">
            Why <span className="text-[#DC2626]">V1 Gaming cafe?</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Everything engineered for the ultimate gaming experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-7 flex flex-col gap-4 group"
              style={{ "--hover-color": f.color } as React.CSSProperties}
            >
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center border border-white/10 bg-[#000000]/60 group-hover:scale-110 transition-transform duration-300">
                {f.icon}
              </div>
              <h3 className="font-heading font-black text-white uppercase text-base">
                {f.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
