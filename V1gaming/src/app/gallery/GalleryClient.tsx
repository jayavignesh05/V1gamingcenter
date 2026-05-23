"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { easeCustom } from "@/components/home/transitions";

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  className: string;
  color: string;
  borderGlow: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: "V1 VIP Lounge Suite",
    description: "Premium room with Majestic high-definition projection, Dolby Atmos, and luxuriously upholstered couches.",
    image: "/images/viplounge.jpg",
    category: "VIP Lounge & Events",
    className: "col-span-1 md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[480px]",
    color: "from-[#FF006E]/80 to-purple-600/80",
    borderGlow: "group-hover:border-[#FF006E]/40 group-hover:shadow-[0_0_30px_rgba(255,0,110,0.3)]",
  },
  {
    id: 2,
    title: "Motion Cockpit Simulator",
    description: "Feel every turn with professional direct-drive steering and tactile transducers.",
    image: "/images/simulation_new.png",
    category: "Zones & Gear",
    className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]",
    color: "from-[#DC2626]/80 to-red-600/80",
    borderGlow: "group-hover:border-[#DC2626]/40 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]",
  },
  {
    id: 3,
    title: "PS5 Esports Arena",
    description: "Lag-free gaming setups with premium 144Hz monitors and DualSense controllers.",
    image: "/images/ps5_new.jpg",
    category: "Zones & Gear",
    className: "col-span-1 md:row-span-2 min-h-[300px] md:min-h-[480px]",
    color: "from-blue-600/80 to-indigo-600/80",
    borderGlow: "group-hover:border-blue-500/40 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]",
  },
  {
    id: 4,
    title: "Full-Scale VR Cage",
    description: "Wireless VR headsets with overhead cable pulleys for complete freedom of movement.",
    image: "/images/vr_gameplay.png",
    category: "Zones & Gear",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    color: "from-emerald-500/80 to-teal-600/80",
    borderGlow: "group-hover:border-emerald-500/40 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]",
  },
  {
    id: 5,
    title: "Spider-Man 2 on PS5",
    description: "Swinging through Marvel's New York at blazing fast speeds in stunning fidelity.",
    image: "/images/spiderman2.webp",
    category: "Popular Games",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    color: "from-red-500/80 to-blue-600/80",
    borderGlow: "group-hover:border-red-500/40 group-hover:shadow-[0_0_30px_rgba(239,68,68,0.3)]",
  },
  {
    id: 6,
    title: "Celebration Zone",
    description: "Host private birthday parties and local tournaments with custom decorations.",
    image: "/images/full_party.png",
    category: "VIP Lounge & Events",
    className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]",
    color: "from-purple-600/80 to-[#FF006E]/80",
    borderGlow: "group-hover:border-purple-500/40 group-hover:shadow-[0_0_30px_rgba(147,51,234,0.3)]",
  },
  {
    id: 7,
    title: "God of War Ragnarök",
    description: "Embark on an epic Norse journey in stunning HDR on our premium PS5 setups.",
    image: "/images/godofwar.avif",
    category: "Popular Games",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    color: "from-amber-600/80 to-stone-600/80",
    borderGlow: "group-hover:border-amber-500/40 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]",
  },
  {
    id: 8,
    title: "Cooperative Sofa Bays",
    description: "Enjoy multiplayer games with friends in comfortable couches with drinks.",
    image: "/images/small_squad.png",
    category: "VIP Lounge & Events",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    color: "from-orange-500/80 to-amber-600/80",
    borderGlow: "group-hover:border-orange-500/40 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]",
  },
  {
    id: 9,
    title: "Esports Stage",
    description: "Main stage for 5v5 tournaments, live casts, and massive cheering crowds.",
    image: "/images/private_event.png",
    category: "VIP Lounge & Events",
    className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]",
    color: "from-violet-600/80 to-indigo-600/80",
    borderGlow: "group-hover:border-violet-500/40 group-hover:shadow-[0_0_30px_rgba(124,58,237,0.3)]",
  },
  {
    id: 10,
    title: "Black Ops 6 Multiplayer",
    description: "Test your skill on competitive lobbies with state-of-the-art gaming gear.",
    image: "/images/callofduty.webp",
    category: "Popular Games",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    color: "from-yellow-600/80 to-amber-700/80",
    borderGlow: "group-hover:border-yellow-500/40 group-hover:shadow-[0_0_30px_rgba(234,179,8,0.3)]",
  },
  {
    id: 11,
    title: "FC 24 Tournament",
    description: "Kick off high-stakes matches on widescreen displays with zero lag.",
    image: "/images/FC24.avif",
    category: "Popular Games",
    className: "col-span-1 md:row-span-1 min-h-[220px]",
    color: "from-green-600/80 to-emerald-700/80",
    borderGlow: "group-hover:border-green-500/40 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]",
  }
];

export default function GalleryClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Use all items directly
  const filteredItems = galleryItems;

  const handlePrev = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === 0 ? filteredItems.length - 1 : prev - 1;
    });
  }, [lightboxIndex, filteredItems.length]);

  const handleNext = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => {
      if (prev === null) return null;
      return prev === filteredItems.length - 1 ? 0 : prev + 1;
    });
  }, [lightboxIndex, filteredItems.length]);

  const handleClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, handlePrev, handleNext, handleClose]);

  // Lock scroll when lightbox is open
  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [lightboxIndex]);

  return (
    <div className="relative min-h-screen bg-[#000000] text-gray-200 pt-28 pb-20 overflow-hidden">
      {/* Background neon blobs */}
      <div className="absolute top-1/6 left-1/3 -translate-x-1/2 w-[450px] h-[450px] rounded-full bg-[#DC2626]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Breadcrumb & Intro Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 text-purple-400 text-xs font-bold uppercase tracking-widest"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Interactive Photo Showcase
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: easeCustom, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-heading font-black text-white uppercase leading-tight tracking-tight"
          >
            GALLERY <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DC2626] to-purple-500">
              EXPERIENCE
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-400 font-medium text-sm sm:text-base"
          >
            Explore our state-of-the-art gaming zones, console battlegrounds, virtual reality cages, and custom VIP event spaces. Click any panel to view fullscreen.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-fr"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => {
              // Calculate index in filtered list for lightbox binding
              return (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, ease: easeCustom }}
                  onClick={() => setLightboxIndex(index)}
                  className={`group relative overflow-hidden rounded-3xl border border-white/5 bg-neutral-900 transition-all duration-500 cursor-pointer ${item.className} ${item.borderGlow}`}
                >
                  {/* Card Image */}
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 ease-out group-hover:scale-105"
                    style={{ backgroundImage: `url('${item.image}')` }}
                  />

                  {/* Glassmorphic Shadow Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

                  {/* Category Tag */}
                  <div className="absolute top-4 left-4 z-20">
                    <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white bg-black/60 backdrop-blur-md border border-white/10 rounded-full">
                      {item.category}
                    </span>
                  </div>

                  {/* Hover Maximize Button */}
                  <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-2 rounded-full bg-[#DC2626]/20 border border-[#DC2626]/40 text-white backdrop-blur-sm shadow-[0_0_10px_rgba(220,38,38,0.3)]">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Contents */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-20 flex flex-col justify-end min-h-[140px]">
                    <span className={`h-1 w-0 group-hover:w-16 bg-gradient-to-r ${item.color} rounded-full transition-all duration-500 mb-3`} />
                    <h3 className="text-xl font-heading font-black text-white uppercase tracking-wide group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-400 text-xs font-medium mt-1 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-75">
                      {item.description}
                    </p>
                  </div>

                  {/* Corner light reflection */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 bg-gradient-to-tr from-white via-transparent to-transparent pointer-events-none" />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 p-8 sm:p-12 rounded-3xl border border-white/5 bg-[#0A0A0A] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#DC2626]/5 blur-[80px] pointer-events-none rounded-full" />
          <div className="space-y-3 max-w-xl text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-heading font-black text-white uppercase">
              Ready to experience this live?
            </h2>
            <p className="text-gray-400 text-sm font-medium">
              Reserve your spot today and game on premium systems. We support individual bookings, group sessions, and VIP Lounge private room hires.
            </p>
          </div>
          <Link
            href="/booking"
            className="flex-shrink-0 inline-flex items-center gap-2 px-8 py-4 bg-[#DC2626] text-white font-heading font-bold uppercase tracking-widest rounded-full hover:bg-[#DC2626]/90 hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
          >
            <Calendar className="w-4 h-4" />
            Book Station Now
          </Link>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6"
            onClick={handleClose}
          >
            {/* Close Button */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 z-50 p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/15 transition-all duration-300"
              aria-label="Close Gallery View"
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Previous Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 sm:left-8 z-40 p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/15 transition-all duration-300"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 sm:right-8 z-40 p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/15 transition-all duration-300"
              aria-label="Next Image"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Center Content Container */}
            <div 
              className="relative max-w-5xl max-h-[80vh] w-full flex flex-col items-center justify-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-full aspect-video md:aspect-[21/9] lg:max-h-[70vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-neutral-950"
                >
                  <Image
                    src={filteredItems[lightboxIndex].image}
                    alt={filteredItems[lightboxIndex].title}
                    fill
                    className="object-cover object-center"
                  />
                  {/* Subtle edge shadow inside */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Text Description Box */}
              <div className="text-center space-y-1.5 max-w-xl px-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#DC2626]">
                  {filteredItems[lightboxIndex].category}
                </span>
                <h2 className="text-xl sm:text-2xl font-heading font-black text-white uppercase tracking-wider">
                  {filteredItems[lightboxIndex].title}
                </h2>
                <p className="text-gray-400 text-xs sm:text-sm font-medium">
                  {filteredItems[lightboxIndex].description}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
