"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function TrendingTitles() {
  const games = [
    { name: "FC 24", img: "/images/FC24.avif" },
    { name: "Spider-Man 2", img: "/images/spiderman2.webp" },
    { name: "God of War", img: "/images/godofwar.avif" },
    { name: "GTA V", img: "/images/GTA5.webp" },
    { name: "Mortal Kombat 1", img: "/images/motralkombat.webp" },
    { name: "Call of Duty", img: "/images/callofduty.webp" },
    { name: "Beat Saber", img: "/images/beatsaber.webp" },
    { name: "Gran Turismo", img: "/images/granturismo.webp" },
    { name: "Fortnite", img: "/images/Fortnite.webp" },
  ];

  return (
    <section className="relative z-10 py-20 bg-[#000000] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-black text-white uppercase mb-2">
              Epic <span className="text-[#DC2626]">Titles</span>
            </h2>
            <p className="text-gray-400">
              Play the latest and greatest blockbusters on our pro stations.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/zones"
              className="text-[#DC2626] font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-3 transition-all"
            >
              View All Zones <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-9 gap-4">
          {games.map((game, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "50px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 transform-gpu"
            >
              <Image
                src={game.img}
                alt={game.name}
                fill
                sizes="(max-width: 640px) 33vw, (max-width: 1024px) 16vw, 11vw"
                className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-60 group-hover:opacity-100 will-change-transform"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <span className="text-white font-heading font-bold text-xs uppercase tracking-wider">
                  {game.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
