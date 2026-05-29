"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { motion } from "framer-motion";

export default function AudioPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    // Set default volume
    audio.volume = 0.5;

    // Sinkronisasi state dengan element audio
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener("play", handlePlay);
    function handlePauseEvent() { handlePause() } // declared separate to avoid clash
    audio.addEventListener("pause", handlePauseEvent);

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePauseEvent);
    };
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.log(e));
      }
    }
  };

  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <div className="fixed top-6 right-6 z-[100] flex gap-3">
      <audio
        id="bg-music"
        ref={audioRef}
        src="/lagu_romantis.mp3"
        loop
      />

      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1 }}
        onClick={togglePlay}
        className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/60 backdrop-blur-md border border-rose-500/30 text-rose-300 hover:bg-rose-900/40 hover:text-rose-100 transition-all shadow-[0_0_15px_rgba(244,63,94,0.2)]"
      >
        {isPlaying ? (
          <div className="flex gap-1 items-center h-4">
            <motion.div animate={{ height: ["4px", "16px", "4px"] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-current rounded-full" />
            <motion.div animate={{ height: ["12px", "4px", "12px"] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-current rounded-full" />
            <motion.div animate={{ height: ["8px", "14px", "8px"] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-current rounded-full" />
          </div>
        ) : (
          <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-current border-b-[6px] border-b-transparent ml-1" />
        )}
      </motion.button>

      <motion.button
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2 }}
        onClick={toggleMute}
        className="w-12 h-12 flex items-center justify-center rounded-full bg-slate-900/60 backdrop-blur-md border border-rose-500/30 text-rose-300 hover:bg-rose-900/40 hover:text-rose-100 transition-all shadow-[0_0_15px_rgba(244,63,94,0.2)]"
      >
        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
      </motion.button>
    </div>
  );
}
