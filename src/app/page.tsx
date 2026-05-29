"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import EnvelopeHero from "@/components/EnvelopeHero";
import LetterSection from "@/components/LetterSection";
import JourneyTimeline from "@/components/JourneyTimeline";
import WordsCards from "@/components/WordsCards";
import SurpriseVideo from "@/components/SurpriseVideo";
import FutureFooter from "@/components/FutureFooter";
import FloatingParticles from "@/components/FloatingParticles";
import AudioPlayer from "@/components/AudioPlayer";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);

  return (
    <main className="bg-slate-950 min-h-screen text-slate-50 selection:bg-rose-500/30 overflow-hidden relative">
      <FloatingParticles />
      <AudioPlayer />

      <AnimatePresence>
        {!isOpened && (
          <EnvelopeHero onOpen={() => setIsOpened(true)} />
        )}
      </AnimatePresence>

      {/* Main Content Container */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isOpened ? 1 : 0 }}
        transition={{ duration: 1.5 }}
        className={`${!isOpened ? "h-screen overflow-hidden pointer-events-none" : ""}`}
      >
        <LetterSection />
        <JourneyTimeline />
        <WordsCards />
        <SurpriseVideo />
        <FutureFooter />
      </motion.div>
    </main>
  );
}
