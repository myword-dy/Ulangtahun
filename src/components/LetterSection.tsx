"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export default function LetterSection() {
  const text = "Selamat ulang tahun, Sayang. Mari kita lihat kembali sejauh mana kita sudah melangkah... Scroll ke bawah.";
  const [displayedText, setDisplayedText] = useState("");
  const [hasStarted, setHasStarted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  useEffect(() => {
    if (!hasStarted) return;

    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 50);

    return () => clearInterval(interval);
  }, [hasStarted, text]);

  return (
    <section ref={containerRef} className="min-h-screen flex flex-col items-center justify-center px-6 relative py-24 z-10">
      <motion.div
        style={{ y }}
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        onViewportEnter={() => setHasStarted(true)}
        transition={{ duration: 1 }}
        className="max-w-3xl mx-auto text-center z-10 bg-slate-900/30 p-10 md:p-16 rounded-3xl backdrop-blur-md border border-rose-500/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
      >
        <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl leading-relaxed text-slate-100 tracking-wide drop-shadow-lg">
          {displayedText}
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ repeat: Infinity, duration: 0.8 }}
            className="inline-block w-[4px] h-[1em] bg-rose-500 ml-2 align-middle shadow-[0_0_10px_rgba(244,63,94,0.8)]"
          />
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: hasStarted && displayedText.length === text.length ? 1 : 0, y: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-12 flex flex-col items-center gap-4 text-rose-300/60"
      >
        <span className="text-sm uppercase tracking-[0.2em] font-bold">Scroll untuk mulai</span>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[2px] h-16 bg-gradient-to-b from-rose-500 to-transparent rounded-full shadow-[0_0_10px_rgba(244,63,94,0.5)]"
        />
      </motion.div>
    </section>
  );
}
