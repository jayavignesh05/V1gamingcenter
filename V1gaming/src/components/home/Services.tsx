"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Car, Gamepad2, Crown, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Simulation Zone",
      icon: <Car className="w-8 h-8 text-[#00D4FF]" />,
      image: "/images/simulation.webp",
      href: "/zones?zone=Simulation",
      desc: "Full-motion racing & flight sims",
      border:
        "hover:border-[#00D4FF] hover:shadow-[0_0_20px_rgba(0,212,255,0.3)]",
    },
    {
      title: "PS5 Zone",
      icon: <Gamepad2 className="w-8 h-8 text-[#DC2626]" />,
      image: "/images/ps5.webp",
      href: "/zones?zone=PS5",
      desc: "4K OLED screens, DualSense haptics",
      border:
        "hover:border-[#DC2626] hover:shadow-[0_0_20px_rgba(220,38,38,0.3)]",
    },
    {
      title: "PS4 Zone",
      icon: <Gamepad2 className="w-8 h-8 text-[#FFD700]" />,
      image: "/images/ps4.webp",
      href: "/zones?zone=PS4",
      desc: "Competitive PS4 Pro setups",
      border:
        "hover:border-[#FFD700] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)]",
    },
    {
      title: "VIP Lounge",
      icon: <Crown className="w-8 h-8 text-[#FF006E]" />,
      image: "/images/viplounge.webp",
      href: "/lounge",
      desc: 'Elite cinematic projection',
      border:
        "hover:border-[#FF006E] hover:shadow-[0_0_20px_rgba(255,0,110,0.3)]",
    },
  ];

  return (
    <section className="relative z-10 py-20 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-heading font-black mb-4 text-white uppercase">
            Choose Your <span className="text-[#00D4FF]">Arena</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Experience the highest tier of competitive gaming.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="transform-gpu"
            >
              <Link
                href={service.href}
                className={`glass-card relative h-[400px] flex flex-col group ${service.border} overflow-hidden`}
              >
                <div className="absolute inset-0 z-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="object-cover opacity-40 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500 will-change-transform"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-[#000000]/40 to-transparent" />
                </div>

                <div className="relative z-10 p-8 mt-auto flex flex-col items-start text-left">
                  <div className="mb-4 p-3 bg-[#000000]/80 rounded-xl border border-white/5 group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-heading font-black uppercase text-white mb-2">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">
                    {service.desc}
                  </p>
                  <div className="flex items-center text-sm font-bold text-gray-500 group-hover:text-white transition-colors uppercase">
                    Explore{" "}
                    <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
