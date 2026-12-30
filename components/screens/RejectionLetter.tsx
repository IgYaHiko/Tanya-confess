"use client";

import { useEffect } from "react";
import {
  motion,
  AnimatePresence,
} from "motion/react";

import { X, Heart } from "lucide-react";
import { rejectionNote } from "@/data/rejectionNote";

interface RejectionLetterProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RejectionLetter({
  isOpen,
  onClose,
}: RejectionLetterProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#210d15]/85 backdrop-blur-md p-5 pointer-events-auto"
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-label="A personal letter"
            initial={{
              opacity: 0,
              scale: 0.85,
              y: 40,
              rotate: -3,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              rotate: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 20,
            }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={(event) => event.stopPropagation()}
            className="relative confession-paper w-full max-w-xl max-h-[85dvh] overflow-y-auto rounded-sm p-7 md:p-12"
          >
            {/* Vintage border */}

            <div className="absolute inset-3 border border-[#9d7755]/30 pointer-events-none" />

            {/* Close button */}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close letter"
              autoFocus
              className="absolute top-5 right-5 text-[#722f37] cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Letter heading */}

            <p className="text-[9px] tracking-[0.3em] text-[#97725d] mb-6">
              ONE LAST LITTLE NOTE
            </p>

            <h2 className="font-handwriting text-4xl md:text-5xl text-[#722f37] mb-7">
              Dear {rejectionNote.recipient},
            </h2>

            {/* Personal message */}

            <div className="space-y-5">
              {rejectionNote.paragraphs.map(
                (paragraph, index) => (
                  <motion.p
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 8,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: index * 0.3,
                      duration: 0.6,
                    }}
                    className="font-heading text-xl md:text-2xl font-medium leading-relaxed text-[#56363c]"
                  >
                    {paragraph}
                  </motion.p>
                )
              )}
            </div>

            {/* Signature */}

            <p className="font-handwriting text-3xl text-right text-[#722f37] mt-8">
              {rejectionNote.signature}
            </p>

            <div className="flex justify-center mt-8">
              <Heart
                size={23}
                strokeWidth={1.2}
                className="text-[#a62d46]"
              />
            </div>

            <button
              type="button"
              onClick={onClose}
              className="block mx-auto mt-5 text-xs text-[#722f37] underline cursor-pointer"
            >
              Close letter
            </button>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}