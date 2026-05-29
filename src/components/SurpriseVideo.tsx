"use client";

import { motion } from "framer-motion";

export default function SurpriseVideo() {
  return (
    <section className="py-32 px-6 max-w-5xl mx-auto relative z-10 flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-20%" }}
        transition={{ duration: 1, type: "spring" }}
        className="relative rounded-3xl p-2 bg-gradient-to-tr from-rose-900 via-rose-500 to-rose-300 shadow-[0_0_50px_rgba(244,63,94,0.4)] w-full"
      >
        <div className="relative rounded-[22px] overflow-hidden bg-slate-950 aspect-video shadow-inner">
          <video
            src="/ucapan_ultah.mp4"
            controls
            playsInline
            className="w-full h-full object-contain"
            onPlay={() => {
              const audio = document.getElementById("bg-music") as HTMLAudioElement;
              if (audio) audio.pause();
            }}
            onEnded={() => {
              const audio = document.getElementById("bg-music") as HTMLAudioElement;
              if (audio) audio.play().catch(e => console.log(e));
            }}
          />
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-16 flex flex-col items-center gap-4 text-rose-300/80"
      >
        <span className="text-sm md:text-base uppercase tracking-[0.2em] font-bold text-center">
          Tonton videonya, lalu scroll ke bawah untuk kejutan terakhir!
        </span>
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-[2px] h-12 bg-gradient-to-b from-rose-500 to-transparent rounded-full shadow-[0_0_10px_rgba(244,63,94,0.5)]"
        />
      </motion.div>
    </section>
  );
}
