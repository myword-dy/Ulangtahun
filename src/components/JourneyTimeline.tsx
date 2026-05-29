"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const nodes = [
  {
    id: 1,
    date: "Chat Pertama",
    text: "Berawal dari sebuah pesan sederhana, tak kusangka akan menjadi cerita seindah ini.",
    image: "/chat_paling_awal.jpg"
  },
  {
    id: 2,
    date: "Awal Cerita",
    text: "Hari di mana semuanya dimulai. Bab pertama dari cerita kita.",
    image: "/Hari di mana semuanya dimulai. Bab pertama dari cerita kita.jpg"
  },
  {
    id: 3,
    date: "Si Imut",
    text: "MY Bini KUH.",
    image: "/Screenshot_20220922_133144.jpg"
  },
  {
    id: 4,
    date: "Semakin Dekat",
    text: "Langkah demi langkah yang kita lewati bersama.",
    image: "/IMG_20231231_144219.jpg"
  },
  {
    id: 5,
    date: "Sicantik",
    text: "Kebersamaan yang terus berlanjut hingga detik ini.",
    image: "/Screenshot_20260529_210259.jpg"
  },
  {
    id: 6,
    date: "SI Manis",
    text: "Senyum ini adalah hal yang selalu ingin aku jaga selamanya.",
    image: "/Screenshot_20260529_210409.jpg"
  },
  {
    id: 7,
    date: "Lebaran Day",
    text: "Dan di hari spesialmu ini, aku bersyukur kita masih terus berjalan bersama.",
    image: "/lebaran_2026.jpg"
  },
];

export default function JourneyTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 px-6 relative max-w-5xl mx-auto z-10">
      <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-slate-800/50 -translate-x-1/2" />
      <motion.div
        className="absolute left-1/2 top-0 bottom-0 w-[4px] bg-gradient-to-b from-rose-400 via-rose-500 to-rose-600 -translate-x-1/2 origin-top shadow-[0_0_15px_rgba(244,63,94,0.8)]"
        style={{ scaleY: lineHeight }}
      />

      <div className="space-y-48 relative z-10 py-24">
        {nodes.map((node, i) => {
          const isEven = i % 2 === 0;
          return (
            <motion.div
              key={node.id}
              initial={{ opacity: 0, scale: 0.5, rotateX: 45 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ type: "spring", bounce: 0.5, duration: 1 }}
              className={`flex flex-col md:flex-row items-center gap-12 ${isEven ? "md:flex-row" : "md:flex-row-reverse"
                } [perspective:1000px]`}
            >
              {/* Content */}
              <div className={`w-full md:w-1/2 flex flex-col ${isEven ? "md:items-end md:text-right" : "md:items-start md:text-left"} items-center text-center`}>
                <div className="bg-slate-900/60 backdrop-blur-xl p-8 rounded-3xl border border-rose-500/20 shadow-[0_0_30px_rgba(0,0,0,0.3)] max-w-md hover:border-rose-500/40 transition-colors">
                  <span className="inline-block px-4 py-1.5 rounded-full bg-rose-500/20 text-rose-300 text-sm font-bold tracking-widest mb-6 shadow-[0_0_10px_rgba(244,63,94,0.2)]">
                    {node.date}
                  </span>
                  <p className="font-serif text-xl sm:text-2xl text-slate-200 leading-relaxed">
                    {node.text}
                  </p>
                </div>
              </div>

              {/* Node Point */}
              <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center hidden md:flex">
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, type: "spring", bounce: 0.6 }}
                  className="w-6 h-6 rounded-full bg-slate-950 border-4 border-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.8)] z-20"
                />
              </div>

              {/* Image Container */}
              <div className="w-full md:w-1/2 flex justify-center">
                <motion.div
                  whileHover={{ scale: 1.05, rotateY: isEven ? -5 : 5, rotateX: 5 }}
                  className="w-full max-w-sm h-[400px] rounded-3xl overflow-hidden bg-slate-900 border border-slate-700/50 relative group flex items-center justify-center shadow-2xl [transform-style:preserve-3d] transition-transform duration-300"
                >
                  {/* Blurred Background */}
                  <div className="absolute inset-0 z-0">
                    <img src={node.image} alt="" className="w-full h-full object-cover opacity-30 blur-md scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-tr from-rose-950/40 to-slate-900/40" />
                  </div>

                  {/* Real Image (Contain) */}
                  <img src={node.image} alt="Memory" className="relative z-10 object-contain w-full h-full p-2 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 drop-shadow-2xl" />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
