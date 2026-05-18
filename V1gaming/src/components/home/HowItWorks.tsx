"use client";

import { motion } from "framer-motion";
import { CalendarCheck, Clock, CheckCircle } from "lucide-react";

export default function HowItWorks() {
  const steps = [
    {
      icon: <CalendarCheck className="w-8 h-8 text-[#DC2626]" />,
      step: "01",
      title: "Pick a Date & Zone",
      desc: "Choose your preferred date and gaming zone — PS5, Simulation, VR, or VIP Lounge.",
    },
    {
      icon: <Clock className="w-8 h-8 text-[#00D4FF]" />,
      step: "02",
      title: "Select Your Slot",
      desc: "Pick from available time slots. Multi-hour sessions supported.",
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-[#22c55e]" />,
      step: "03",
      title: "Confirm & Play",
      desc: "Confirm your booking and show up — your station will be ready and waiting.",
    },
  ];

  return (
    <section className="relative z-10 py-20 bg-[#000000] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-4 text-white uppercase">
            How It <span className="text-[#DC2626]">Works</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Book your session in 3 simple steps.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* connecting line */}
          <div className="hidden md:block absolute top-12 left-1/3 right-1/3 h-px bg-gradient-to-r from-transparent via-[#DC2626]/40 to-transparent" />

          {steps.map((s, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative flex flex-col items-center text-center gap-4 p-8 glass-panel"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#000000] border border-white/10 flex items-center justify-center">
                {s.icon}
              </div>
              <span className="text-5xl font-heading font-black text-white/5 absolute top-4 right-6 select-none">
                {s.step}
              </span>
              <h3 className="font-heading font-black text-white uppercase text-base">
                {s.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
