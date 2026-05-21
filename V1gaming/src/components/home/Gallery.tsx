"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { easeCustom } from "./transitions";
import { ArrowRight, Image as ImageIcon } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  className: string;
  tag: string;
  color: string;
  borderGlow: string;
}

const galleryPreviewItems: GalleryItem[] = [
  {
    id: 1,
    title: "V1 VIP Lounge",
    subtitle: "Premium Suite with Majestic High-Definition Projection & Luxuriously Upholstered Couches",
    image: "/images/viplounge.jpg",
    className: "col-span-1 md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[480px]",
    tag: "VIP Lounge",
    color: "from-[#FF006E]/80 to-purple-600/80",
    borderGlow: "group-hover:border-[#FF006E]/40 group-hover:shadow-[0_0_30px_rgba(255,0,110,0.3)]",
  },
  {
    id: 2,
    title: "Simulation Racing",
    subtitle: "Full-motion cockpit rigs",
    image: "/images/simulation_new.png",
    className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]",
    tag: "Racing",
    color: "from-[#DC2626]/80 to-red-600/80",
    borderGlow: "group-hover:border-[#DC2626]/40 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]",
  },
  {
    id: 3,
    title: "PS5 Esports Arena",
    subtitle: "State-of-the-art console bays",
    image: "/images/ps5_new.jpg",
    className: "col-span-1 md:row-span-2 min-h-[300px] md:min-h-[480px]",
    tag: "Consoles",
    color: "from-blue-600/80 to-indigo-600/80",
    borderGlow: "group-hover:border-blue-500/40 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]",
  },
  {
    id: 4,
    title: "Immersive VR Arena",
    subtitle: "360° virtual battles",
    image: "/images/vr_gameplay.png",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    tag: "VR Arena",
    color: "from-emerald-500/80 to-teal-600/80",
    borderGlow: "group-hover:border-emerald-500/40 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]",
  },
  {
    id: 5,
    title: "Squad Celebrations",
    subtitle: "Birthdays & private streams",
    image: "/images/small_squad.png",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    tag: "Events",
    color: "from-amber-500/80 to-orange-600/80",
    borderGlow: "group-hover:border-amber-500/40 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]",
  },
  {
    id: 6,
    title: "Grand Tournaments",
    subtitle: "Competitive esports setups",
    image: "/images/private_event.png",
    className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]",
    tag: "Tournaments",
    color: "from-purple-600/80 to-[#FF006E]/80",
    borderGlow: "group-hover:border-purple-500/40 group-hover:shadow-[0_0_30px_rgba(147,51,234,0.3)]",
  },
];

export default function Gallery() {
  return (
    <section className="relative z-10 py-24 bg-[#0a0a0a] border-t border-white/5 overflow-hidden">
      {/* Background ambient lighting glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#DC2626]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeCustom }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#DC2626]/30 bg-[#DC2626]/5 text-[#DC2626] text-xs font-bold uppercase tracking-widest">
              <ImageIcon className="w-3.5 h-3.5" />
              Inside the Arena
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-black text-white uppercase leading-tight">
              OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] to-purple-500">GALLERY</span>
            </h2>
            <p className="text-gray-400 max-w-xl font-medium">
              Take a visual tour of V1 Gaming Center. Discover our high-performance setups, private suites, and top-tier gaming systems.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: easeCustom, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <Link
              href="/gallery"
              className="group/link inline-flex items-center gap-3 px-6 py-3 border border-white/10 hover:border-[#DC2626]/50 bg-white/5 hover:bg-[#DC2626]/5 text-white hover:text-[#DC2626] font-semibold text-sm uppercase tracking-widest rounded-full transition-all duration-300"
            >
              View Full Gallery
              <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:auto-rows-min">
          {galleryPreviewItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: easeCustom, delay: index * 0.05 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/5 bg-neutral-900 transition-all duration-500 ${item.className} ${item.borderGlow}`}
            >
              {/* Card Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                style={{ backgroundImage: `url('${item.image}')` }}
              />
              
              {/* Gradient Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-95" />
              
              {/* Card Label Tag */}
              <div className="absolute top-4 left-4 z-20">
                <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/10 rounded-full">
                  {item.tag}
                </span>
              </div>

              {/* Card Contents */}
              <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col justify-end min-h-[140px]">
                <span className={`h-1 w-0 group-hover:w-16 bg-gradient-to-r ${item.color} rounded-full transition-all duration-500 mb-3`} />
                <h3 className="text-xl font-heading font-black text-white uppercase tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-xs font-medium mt-1 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                  {item.subtitle}
                </p>
              </div>

              {/* Decorative corner light overlay on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-tr from-white via-transparent to-transparent pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
