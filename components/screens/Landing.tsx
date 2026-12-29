"use client";

import { motion } from "motion/react";
import { Heart } from "lucide-react";

interface LandingProps {
  onOpen: () => void;
}

const Landing = ({ onOpen }: LandingProps) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.p
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-accent text-xs tracking-[0.5em] mb-10"
      >
        DECEMBER 2026
      </motion.p>

      {/* Envelope */}
      <motion.button
        onClick={onOpen}
        aria-label="Open my letter"
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-40 h-28 bg-[#F8EFE6] rounded-md cursor-pointer shadow-2xl mb-10"
      >
        {/* Envelope flap */}
        <div
          className="absolute inset-0 bg-[#E6D3C4]"
          style={{
            clipPath: "polygon(0 0, 100% 0, 50% 65%)",
          }}
        />

        {/* Wax seal */}
        <div className="absolute top-[48%] left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-lg">
          <Heart
            size={18}
            fill="#F8EFE6"
            color="#F8EFE6"
          />
        </div>
      </motion.button>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="font-heading text-5xl md:text-7xl"
      >
        Before December
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="font-handwriting text-muted text-6xl md:text-8xl"
      >
        ends...
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-foreground/60 text-sm max-w-xs leading-relaxed mt-6"
      >
        There is something my heart has been
        wanting to tell you.
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onOpen}
        className="mt-8 px-8 py-3 border border-accent/40 rounded-lg bg-primary cursor-pointer"
      >
        Open my letter ♡
      </motion.button>

      <p className="absolute bottom-6 text-[10px] tracking-[0.4em] text-muted/50">
        MADE WITH LOVE
      </p>
    </motion.section>
  );
};

export default Landing;