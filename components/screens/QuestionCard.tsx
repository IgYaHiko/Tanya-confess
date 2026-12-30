"use client";

import { motion } from "motion/react";
import { Heart, Check } from "lucide-react";
import type { Question } from "@/data/questions";

interface QuestionCardProps {
  question: Question;
  step: number;
  answer: string;
  direction: number;
  onAnswer: (answer: string) => void;
}

const QuestionCard = ({
  question,
  step,
  answer,
  direction,
  onAnswer,
}: QuestionCardProps) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: direction * 35,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      exit={{
        opacity: 0,
        x: direction * -35,
      }}
      transition={{
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="w-full max-w-lg mx-auto text-center"
    >
      {/* Chapter number */}

      <p className="text-accent text-[10px] tracking-[0.5em]">
        CHAPTER {String(step + 1).padStart(2, "0")}
      </p>

      {/* Animated heart */}

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
        }}
        transition={{
          duration: 2.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="flex justify-center mt-7 mb-5"
      >
        <Heart
          size={30}
          strokeWidth={1.2}
          className="text-muted"
        />
      </motion.div>

      {/* Question title */}

      <h1 className="font-heading text-4xl md:text-5xl leading-tight">
        {question.title}
      </h1>

      {/* Subtitle */}

      {question.subtitle && (
        <p className="font-handwriting text-2xl text-muted/80 mt-4">
          {question.subtitle}
        </p>
      )}

      {/* Answer section */}

      <div className="mt-8 space-y-3">

        {/* Multiple choice and boolean questions */}

        {(question.type === "choice" ||
          question.type === "boolean") &&
          question.options?.map((option, index) => (
            <motion.button
              key={option}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onAnswer(option)}
              aria-pressed={answer === option}
              className={`relative w-full flex items-center gap-4 px-5 py-4 rounded-xl border text-left backdrop-blur-md cursor-pointer transition-colors duration-300 ${
                answer === option
                  ? "bg-primary/70 border-accent/60"
                  : "bg-white/5 border-white/10 hover:bg-white/10"
              }`}
            >
              <span className="font-heading text-xl text-accent">
                {String.fromCharCode(65 + index)}.
              </span>

              <span className="text-sm flex-1">
                {option}
              </span>

              {answer === option && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <Check
                    size={18}
                    className="text-accent"
                  />
                </motion.span>
              )}
            </motion.button>
          ))}

        {/* Text answer */}

        {question.type === "text" && (
          <div>
            <textarea
              value={answer}
              onChange={(event) =>
                onAnswer(event.target.value)
              }
              aria-label={question.title}
              placeholder={question.placeholder}
              maxLength={500}
              className="w-full min-h-36 resize-none rounded-xl border border-accent/20 bg-white/5 backdrop-blur-md p-5 text-sm leading-relaxed outline-none focus:border-accent/60 transition-colors placeholder:text-muted/30"
            />

            <p className="text-right text-[10px] text-muted/50 mt-2">
              {answer.length}/500
            </p>
          </div>
        )}

      </div>

      {!question.required && (
        <p className="text-xs text-muted/40 mt-4">
          You can skip this one if you want. ♡
        </p>
      )}
    </motion.div>
  );
};

export default QuestionCard;