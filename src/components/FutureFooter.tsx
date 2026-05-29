"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import confetti from "canvas-confetti";
import { useState, useRef } from "react";
import { Heart } from "lucide-react";

export default function FutureFooter() {
  const [hasTriggered, setHasTriggered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["50%", "0%"]);

  const triggerConfetti = () => {
    if (hasTriggered) return;
    setHasTriggered(true);

    const duration = 5 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 15,
        angle: 60,
        spread: 80,
        origin: { x: 0 },
        colors: ["#f43f5e", "#fb7185", "#fda4af", "#ffffff"],
        startVelocity: 45,
      });
      confetti({
        particleCount: 15,
        angle: 120,
        spread: 80,
        origin: { x: 1 },
        colors: ["#f43f5e", "#fb7185", "#fda4af", "#ffffff"],
        startVelocity: 45,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  };

  return (
    <section ref={containerRef} className="min-h-screen flex flex-col items-center justify-center px-6 py-24 relative overflow-hidden z-10">
      <div className="absolute inset-0 bg-gradient-to-t from-rose-950/40 via-slate-950 to-slate-950 pointer-events-none -z-10" />

      <motion.div
        style={{ y }}
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-20%" }}
        onViewportEnter={triggerConfetti}
        transition={{ duration: 1.5, type: "spring" }}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          className="flex justify-center mb-12"
        >
          <Heart size={80} className="fill-rose-500 text-rose-500 drop-shadow-[0_0_50px_rgba(244,63,94,0.8)]" />
        </motion.div>

        <h2 className="font-serif text-5xl md:text-7xl text-slate-100 mb-8 leading-tight drop-shadow-2xl">
          Selamat Ulang Tahun, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-rose-500 to-rose-300">
            Vina Sayang kuh sayang
          </span>
        </h2>

        <p className="text-2xl md:text-3xl text-slate-300 font-serif leading-relaxed mb-16">
          &quot;Mari terus merangkai cerita selamanya membangun masa depan kita&quot;
        </p>

        <motion.div
          animate={{ textShadow: ["0 0 20px #f43f5e", "0 0 60px #f43f5e", "0 0 20px #f43f5e"] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="font-serif text-6xl md:text-8xl font-bold text-rose-100 mb-16"
        >
          Soon With My Love
        </motion.div>

        <div className="flex items-center justify-center gap-6 text-rose-200/50 text-sm tracking-[0.3em] uppercase font-bold">
          <span>∞</span>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-rose-500/50 to-transparent" />
          <span>My Bini</span>
          <div className="w-20 h-[2px] bg-gradient-to-r from-transparent via-rose-500/50 to-transparent" />
          <span>∞</span>
        </div>
      </motion.div>
    </section>
  );
}
