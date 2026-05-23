"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, Calendar } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { easeCustom } from "@/components/home/transitions";

interface GalleryItem {
  id: number;
  image: string;
  className: string;
  borderGlow: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, image: "/images/gallary/DSC03183.JPG", className: "col-span-1 md:col-span-2 md:row-span-2 min-h-[300px] md:min-h-[480px]", borderGlow: "group-hover:border-[#FF006E]/40 group-hover:shadow-[0_0_30px_rgba(255,0,110,0.3)]" },
  { id: 2, image: "/images/gallary/DSC03187.JPG", className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-[#DC2626]/40 group-hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]" },
  { id: 3, image: "/images/gallary/DSC03194.JPG", className: "col-span-1 md:row-span-2 min-h-[300px] md:min-h-[480px]", borderGlow: "group-hover:border-blue-500/40 group-hover:shadow-[0_0_30px_rgba(37,99,235,0.3)]" },
  { id: 4, image: "/images/gallary/DSC03199.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-emerald-500/40 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]" },
  { id: 5, image: "/images/gallary/DSC03201.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-amber-500/40 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.3)]" },
  { id: 6, image: "/images/gallary/DSC03205.JPG", className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-purple-500/40 group-hover:shadow-[0_0_30px_rgba(147,51,234,0.3)]" },
  { id: 7, image: "/images/gallary/DSC03209.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-violet-500/40 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]" },
  { id: 8, image: "/images/gallary/DSC03218.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-pink-500/40 group-hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]" },
  { id: 9, image: "/images/gallary/DSC03219.JPG", className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-fuchsia-500/40 group-hover:shadow-[0_0_30px_rgba(217,70,239,0.3)]" },
  { id: 10, image: "/images/gallary/DSC03234.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-yellow-500/40 group-hover:shadow-[0_0_30px_rgba(234,179,8,0.3)]" },
  { id: 11, image: "/images/gallary/DSC03238.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-green-500/40 group-hover:shadow-[0_0_30px_rgba(34,197,94,0.3)]" },
  { id: 12, image: "/images/gallary/DSC03240.JPG", className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-cyan-500/40 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]" },
  { id: 13, image: "/images/gallary/DSC03241.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-blue-500/40 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]" },
  { id: 14, image: "/images/gallary/DSC03261.JPG", className: "col-span-1 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-indigo-500/40 group-hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]" },
  { id: 15, image: "/images/gallary/DSC03266.JPG", className: "col-span-1 md:col-span-2 md:row-span-1 min-h-[220px]", borderGlow: "group-hover:border-rose-500/40 group-hover:shadow-[0_0_30px_rgba(244,63,94,0.3)]" },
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

                  {/* Hover Maximize Button */}
                  <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="p-2 rounded-full bg-[#DC2626]/20 border border-[#DC2626]/40 text-white backdrop-blur-sm shadow-[0_0_10px_rgba(220,38,38,0.3)]">
                      <Maximize2 className="w-4 h-4" />
                    </div>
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
                    alt={`Gallery Image ${lightboxIndex + 1}`}
                    fill
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
