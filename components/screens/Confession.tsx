"use client";

import { motion, useReducedMotion } from "motion/react";
import { Heart, ArrowRight, ArrowLeft } from "lucide-react";

import { confession } from "@/data/confession";

interface ConfessionProps {
  onContinue: () => void;
  onPrevious: () => void;
}

const Confession = ({
  onContinue,
  onPrevious,
}: ConfessionProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.8 }}
      className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-5 pt-36 pb-16"
    >
      {/* Chapter heading */}

      <motion.div
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 15,
        }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <p className="text-accent text-[10px] tracking-[0.4em]">
          SOMETHING UNSPOKEN
        </p>

        <h1 className="font-heading text-4xl md:text-6xl mt-4">
          From my heart.
        </h1>

        <p className="font-handwriting text-muted text-2xl mt-2">
          A little letter, just for you.
        </p>
      </motion.div>

      {/* Vintage letter */}

      <motion.article
        initial={{
          opacity: 0,
          y: reduceMotion ? 0 : 30,
          rotate: reduceMotion ? 0 : -2,
        }}
        animate={{
          opacity: 1,
          y: 0,
          rotate: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.9,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative w-full max-w-xl confession-paper rounded-sm px-7 py-10 md:px-12 md:py-12"
      >
        {/* Decorative border */}

        <div className="absolute inset-3 border border-[#9d7755]/35 pointer-events-none" />

        {/* Date */}

        <p className="relative text-right font-heading text-sm text-[#97725d]">
          {confession.date}
        </p>

        {/* Greeting */}

        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: reduceMotion ? 0 : 0.4,
          }}
          className="font-handwriting text-4xl md:text-5xl text-[#722f37] mt-6 mb-8"
        >
          Dear {confession.recipient},
        </motion.h2>

        {/* Letter paragraphs */}

        <div className="space-y-5">
          {confession.paragraphs.map(
            (paragraph, index) => (
              <motion.p
                key={index}
                initial={{
                  opacity: 0,
                  y: reduceMotion ? 0 : 10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                  delay: reduceMotion
                    ? 0
                    : 0.6 + index * 0.35,
                }}
                className="font-heading font-medium text-xl md:text-2xl leading-relaxed text-[#56363c]"
              >
                {paragraph}
              </motion.p>
            )
          )}
        </div>

        {/* Signature */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: reduceMotion ? 0 : 2.4,
          }}
          className="text-right mt-10 mb-4"
        >
          <p className="font-heading text-lg text-[#97725d]">
            {confession.signature}
          </p>

          <p className="font-handwriting text-4xl text-[#722f37]">
            {confession.sender}
          </p>
        </motion.div>

        {/* Wax seal */}

        <motion.div
          initial={{
            opacity: 0,
            scale: reduceMotion ? 1 : 0,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: reduceMotion ? 0 : 2.7,
            type: "spring",
            stiffness: 180,
            damping: 15,
          }}
          className="absolute -bottom-7 left-1/2 -translate-x-1/2"
        >
          <div className="wax-seal w-14 h-14 rounded-full flex items-center justify-center">
            <Heart
              size={24}
              strokeWidth={1.5}
              fill="#e7b5b8"
              className="text-[#e7b5b8]"
            />
          </div>
        </motion.div>
      </motion.article>

      {/* Navigation */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          delay: reduceMotion ? 0 : 2.8,
          duration: 0.8,
        }}
        className="w-full max-w-xl flex items-center justify-between gap-4 mt-16"
      >
        <motion.button
          type="button"
          whileHover={{ x: -3 }}
          whileTap={{ scale: 0.95 }}
          onClick={onPrevious}
          className="flex items-center gap-2 text-sm text-muted/70 cursor-pointer"
        >
          <ArrowLeft size={17} />
          Previous
        </motion.button>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={onContinue}
          className="flex items-center gap-3 bg-primary border border-accent/30 rounded-xl px-5 py-3 text-sm cursor-pointer"
        >
          One last question
          <ArrowRight size={17} />
        </motion.button>
      </motion.div>

      {/* Footer */}

      <p className="font-handwriting text-xl text-muted/40 text-center mt-10">
        Some feelings deserve to be written down. ♡
      </p>
    </motion.section>
  );
};

export default Confession;