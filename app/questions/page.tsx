"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";

import QuestionCard from "@/components/screens/QuestionCard";
import { questions } from "@/data/questions";
import useLocalStorage from "@/hooks/useLocalStorage";

import {
  useExperience,
} from "@/components/providers/ExperienceProvider";

export default function QuestionsPage() {
  const router = useRouter();
  const { playSound } = useExperience();

  // Persistent states

  const [savedStep, setCurrentStep, stepLoaded] =
    useLocalStorage("december-step", 0);

  const [answers, setAnswers, answersLoaded] =
    useLocalStorage<Record<string, string>>(
      "december-answers",
      {}
    );

  // Animation direction

  const [direction, setDirection] = useState(1);

  // Question information

  const totalQuestions = questions.length;

  const currentStep = Math.max(
    0,
    Math.min(savedStep, totalQuestions - 1)
  );

  const question = questions[currentStep];

  const currentAnswer = answers[question.id] ?? "";

  const isLastQuestion =
    currentStep === totalQuestions - 1;

  const canContinue =
    !question.required || currentAnswer.trim().length > 0;

  const progress =
    ((currentStep + 1) / totalQuestions) * 100;

  // Handle answer selection

  const handleAnswer = (answer: string) => {
    if (
      question.type !== "text" &&
      answer !== currentAnswer
    ) {
      playSound("select", 0.25);
    }

    setAnswers((prev) => ({
      ...prev,
      [question.id]: answer,
    }));
  };

  // Next question

  const handleNext = () => {
    if (!canContinue) return;

    playSound("transition", 0.35);

    if (isLastQuestion) {
      router.push("/confession");
      return;
    }

    setDirection(1);
    setCurrentStep(currentStep + 1);
  };

  // Previous question

  const handlePrevious = () => {
    playSound("transition", 0.25);

    if (currentStep === 0) {
      router.push("/");
      return;
    }

    setDirection(-1);
    setCurrentStep(currentStep - 1);
  };

  // Wait for LocalStorage

  if (!stepLoaded || !answersLoaded) {
    return (
      <div className="min-h-dvh flex items-center justify-center">
        <p className="font-handwriting text-2xl text-muted animate-pulse">
          Remembering our little moments...
        </p>
      </div>
    );
  }

  return (
    <section className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-6 pt-36 pb-12">

      <div className="w-full max-w-lg">

        {/* Progress information */}

        <div className="mb-10">

          <div className="flex items-center justify-between mb-3">

            <span className="text-[10px] tracking-[0.3em] text-accent">
              OUR LITTLE STORY
            </span>

            <span className="text-xs text-muted/60">
              {String(currentStep + 1).padStart(2, "0")}
              {" / "}
              {String(totalQuestions).padStart(2, "0")}
            </span>

          </div>

          {/* Progress bar */}

          <div
            role="progressbar"
            aria-label="Question progress"
            aria-valuenow={currentStep + 1}
            aria-valuemin={0}
            aria-valuemax={totalQuestions}
            className="w-full h-0.5 bg-white/10 rounded-full overflow-hidden"
          >
            <motion.div
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{
                duration: 0.5,
                ease: "easeInOut",
              }}
              className="h-full bg-accent rounded-full"
            />
          </div>

        </div>

        {/* Animated question */}

        <AnimatePresence
          mode="wait"
          custom={direction}
        >
          <QuestionCard
            key={question.id}
            question={question}
            step={currentStep}
            answer={currentAnswer}
            direction={direction}
            onAnswer={handleAnswer}
          />
        </AnimatePresence>

        {/* Navigation */}

        <div className="flex items-center justify-between gap-4 mt-10">

          {/* Previous button */}

          <motion.button
            type="button"
            whileHover={{ x: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={handlePrevious}
            className="flex items-center gap-2 text-sm text-muted/70 hover:text-foreground transition-colors cursor-pointer"
          >
            <ArrowLeft size={17} strokeWidth={1.5} />

            {currentStep === 0 ? "Home" : "Previous"}
          </motion.button>

          {/* Next button */}

          <motion.button
            type="button"
            whileHover={
              canContinue ? { scale: 1.03 } : {}
            }
            whileTap={
              canContinue ? { scale: 0.97 } : {}
            }
            disabled={!canContinue}
            onClick={handleNext}
            className="flex items-center gap-3 bg-primary border border-accent/25 px-6 py-3 rounded-xl text-sm cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed transition-opacity"
          >
            {isLastQuestion
              ? "Something more"
              : !currentAnswer.trim() && !question.required
                ? "Skip"
                : "Continue"}

            <ArrowRight size={17} strokeWidth={1.5} />
          </motion.button>

        </div>

        {/* Footer */}

        <p className="font-handwriting text-xl text-muted/40 text-center mt-12">
          One little moment at a time ♡
        </p>

      </div>
    </section>
  );
}