"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Faq() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "What is the best premium gaming center and esports cafe in Redhills, Chennai?",
      a: "V1 Gaming Center is the ultimate premium esports lounge and gaming cafe in Redhills, Kalpalayam, Chennai-600099. We feature state-of-the-art PS5 & PS4 zones, virtual reality (VR) arenas, high-end cockpit simulation racing rigs, cafe, and private VIP celebration lounges.",
    },
    {
      q: "How can I book a gaming slot online at V1 Gaming Center Chennai?",
      a: "You can instantly reserve a station at V1 Gaming Center by visiting our online booking page at v1gamingcafe.com/booking. Choose your preferred date, select the gaming zone (PS5, PS4, Simulation, VR, or Lounge), pick your hours, and confirm your slot instantly.",
    },
    {
      q: "Does V1 Gaming Center offer PlayStation controller and console repair in Chennai?",
      a: "Yes, V1 Gaming Center operates a professional console sales and repair shop in Chennai. We provide rapid diagnostic services, deep system cleaning, thermal paste replacements, and expert joystick analog stick drift repair for PS5 DualSense and PS4 DualShock controllers.",
    },
    {
      q: "Can I book a private VIP lounge for parties or sports screenings at V1 Gaming Center?",
      a: "Yes! V1 Gaming Center offers an exclusive private VIP Lounge and Celebrations space equipped with a Majestic high-definition projection, surround sound, and luxuriously upholstered couches. It is ideal for hosting private gaming experiences, birthday, anniversary parties, get together, and live OTT, match screenings.",
    },
  ];

  return (
    <section className="relative z-10 py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-4 text-white uppercase">
            Frequently Asked <span className="text-[#DC2626]">Questions</span>
          </h2>
          <p className="text-gray-400">
            Everything you need to know about V1 Gaming Center.
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="border border-white/10 bg-[#000000] rounded-2xl overflow-hidden transition-colors hover:border-white/20"
            >
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none group"
              >
                <h3 className="font-heading font-bold text-white text-lg pr-4 group-hover:text-[#DC2626] transition-colors">
                  {faq.q}
                </h3>
                <ChevronDown
                  className={`w-6 h-6 text-gray-400 group-hover:text-[#DC2626] transition-all duration-300 flex-shrink-0 ${
                    openFaq === idx ? "rotate-180 text-[#DC2626]" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openFaq === idx && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-6 px-6 text-gray-400 text-sm leading-relaxed">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
