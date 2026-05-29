"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const traits = [
  { word: "Manis", emoji: "🥰" },
  { word: "Sabar", emoji: "😌" },
  { word: "Cantik", emoji: "✨" },
  { word: "Rumah", emoji: "🏡" },
  { word: "Nyaman", emoji: "🧸" },
  { word: "Tulus", emoji: "🤍" },
  { word: "Supportif", emoji: "🤝" },
  { word: "Spesial", emoji: "🌟" },
  { word: "Satu-satunya", emoji: "💍" },
  { word: "Masa Depanku", emoji: "👰‍♀️" },
];

export default function WordsCards() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Otomatis pindah slide setiap 3 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % traits.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 px-6 max-w-4xl mx-auto relative z-10">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-serif text-4xl md:text-5xl text-slate-200 mb-6 drop-shadow-md">Kamu Adalah...</h2>
        <div className="w-32 h-1 bg-gradient-to-r from-transparent via-rose-500 to-transparent mx-auto" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative h-[400px] w-full max-w-2xl mx-auto flex items-center justify-center cursor-pointer"
        onClick={() => setCurrentIndex((prev) => (prev + 1) % traits.length)}
      >
        {/* Glassmorphism Container */}
        <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-2xl border border-rose-500/20 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.3)] hover:border-rose-500/40 transition-colors duration-500"></div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.2, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
            className="relative z-10 flex flex-col items-center justify-center text-center p-8 w-full"
          >
            <motion.div
              animate={{ rotate: [0, -5, 5, 0], scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="text-8xl md:text-[140px] mb-8 drop-shadow-[0_0_40px_rgba(244,63,94,0.4)]"
            >
              {traits[currentIndex].emoji}
            </motion.div>
            <h3 className="text-4xl md:text-6xl font-serif text-rose-100 font-medium tracking-wide drop-shadow-[0_0_15px_rgba(244,63,94,0.5)]">
              {traits[currentIndex].word}
            </h3>
          </motion.div>
        </AnimatePresence>

        {/* Progress indicators */}
        <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-20">
          {traits.map((_, i) => (
            <div
              key={i}
              onClick={(e) => {
                e.stopPropagation();
                setCurrentIndex(i);
              }}
              className={`h-2 rounded-full transition-all duration-500 cursor-pointer ${i === currentIndex
                  ? "w-10 bg-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.8)]"
                  : "w-2 bg-slate-700/50 hover:bg-slate-500"
                }`}
            />
          ))}
        </div>
      </motion.div>

      <p className="text-center text-slate-500 mt-6 text-sm tracking-widest uppercase">
        Tunggu atau Klik untuk Lanjut
      </p>
    </section>
  );
}
