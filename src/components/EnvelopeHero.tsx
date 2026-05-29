"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Heart } from "lucide-react";

interface EnvelopeHeroProps {
  onOpen: () => void;
}

export default function EnvelopeHero({ onOpen }: EnvelopeHeroProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);

    // Play the background music when envelope is opened
    const audio = document.getElementById("bg-music") as HTMLAudioElement;
    if (audio) {
      audio.play().catch(e => console.log("Audio play failed:", e));
    }

    setTimeout(() => {
      onOpen();
    }, 1500); // Wait for envelope animation to finish before transitioning
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 px-4"
      initial={{ opacity: 1 }}
      animate={{ opacity: isOpen ? 0 : 1, pointerEvents: isOpen ? "none" : "auto" }}
      transition={{ duration: 1, delay: 1 }}
    >
      <div className="relative w-full max-w-md aspect-[4/3] mb-8 [perspective:1000px]">
        <motion.div
          className="w-full h-full relative [transform-style:preserve-3d]"
          animate={isOpen ? { rotateX: 180, scale: 0.8, opacity: 0 } : {}}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* Envelope Body */}
          <div className="absolute inset-0 bg-red-950/80 rounded-lg shadow-2xl border border-red-900/50 flex items-center justify-center overflow-hidden backdrop-blur-sm">
            {/* Flap placeholder lines to make it look like an envelope */}
            <div className="absolute top-0 left-0 w-full h-full border-t-[150px] border-l-[180px] border-r-[180px] border-b-[150px] border-t-red-900/40 border-l-transparent border-r-transparent border-b-transparent opacity-50 z-10 sm:border-l-[220px] sm:border-r-[220px]"></div>

            <motion.div
              className="z-20 text-red-200/80"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
            >
              <Heart size={48} className="fill-red-500/50" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={handleOpen}
        disabled={isOpen}
        className="relative group px-8 py-4 bg-gradient-to-r from-red-900 to-rose-900 rounded-full font-serif text-xl tracking-wide shadow-[0_0_40px_-10px_rgba(225,29,72,0.5)] overflow-hidden transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
        whileHover={{ boxShadow: "0 0 60px -10px rgba(225,29,72,0.7)" }}
      >
        <span className="relative z-10 flex items-center gap-3">
          Buka untuk MY BINI <Heart size={18} className="fill-current" />
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-rose-800 to-red-800 opacity-0 group-hover:opacity-100 transition-opacity" />
      </motion.button>
    </motion.div>
  );
}
