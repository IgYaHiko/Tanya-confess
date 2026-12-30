"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {
  motion,
  AnimatePresence,
} from "motion/react";

import {
  ArrowLeft,
  ArrowRight,
  Heart,
  LoaderCircle,
  AlertCircle,
  Send,
} from "lucide-react";

import QuestionCard from "@/components/screens/QuestionCard";

import { questions } from "@/data/questions";

import { useExperience } from "@/components/providers/ExperienceProvider";

import useLocalStorage from "@/hooks/useLocalStorage";
import useSubmitResponses from "@/hooks/useSubmitResponses";

export default function QuestionsPage() {
  const router = useRouter();

  const { playSound } = useExperience();

  /* =====================================
     PERSISTENT QUESTION PROGRESS
  ===================================== */

  const [savedStep, setSavedStep, stepLoaded] =
    useLocalStorage("december-step", 0);

  const [answers, setAnswers, answersLoaded] =
    useLocalStorage<Record<string, string>>(
      "december-answers",
      {}
    );

  const [direction, setDirection] = useState(1);

  /* =====================================
     FIREBASE RESPONSE SUBMISSION
  ===================================== */

  const {
    submitResponses,
    isSubmitting,
    error,
  } = useSubmitResponses();

  /* =====================================
     CURRENT QUESTION
  ===================================== */

  const totalQuestions = questions.length;

  const step = Math.min(
    Math.max(savedStep, 0),
    totalQuestions - 1
  );

  const question = questions[step];

  const answer = answers[question.id] || "";

  const isLastQuestion =
    step === totalQuestions - 1;

  const canContinue =
    !question.required ||
    answer.trim().length > 0;

  const progress =
    ((step + 1) / totalQuestions) * 100;

  /* =====================================
     HANDLE ANSWER
  ===================================== */

  const handleAnswer = (value: string) => {
    if (isSubmitting) return;

    setAnswers((previous) => ({
      ...previous,
      [question.id]: value,
    }));

    if (question.type !== "text") {
      playSound("select", 0.25);
    }
  };

  /* =====================================
     PREVIOUS QUESTION
  ===================================== */

  const handlePrevious = () => {
    if (isSubmitting) return;

    playSound("transition", 0.25);

    if (step === 0) {
      router.push("/");
      return;
    }

    setDirection(-1);
    setSavedStep(step - 1);
  };

  /* =====================================
     NEXT QUESTION
  ===================================== */

  const handleNext = () => {
    if (
      !canContinue ||
      isSubmitting ||
      isLastQuestion
    ) {
      return;
    }

    playSound("transition", 0.25);

    setDirection(1);
    setSavedStep(step + 1);
  };

  /* =====================================
     CONTINUE TO CONFESSION
  ===================================== */

  const goToConfession = () => {
    playSound("transition", 0.35);

    router.push("/confession");
  };

  /* =====================================
     SUBMIT ANSWERS TO FIREBASE
  ===================================== */

  const handleSubmit = async () => {
    if (!canContinue || isSubmitting) return;

    playSound("click", 0.25);

    const success = await submitResponses(answers);

    if (success) {
      goToConfession();
    }
  };

  /* =====================================
     CONTINUE PRIVATELY
  ===================================== */

  const handleContinuePrivately = () => {
    if (!canContinue || isSubmitting) return;

    goToConfession();
  };

  /* =====================================
     LOADING STATE
  ===================================== */

  if (!stepLoaded || !answersLoaded) {
    return (
      <section className="min-h-dvh flex items-center justify-center">
        <p className="font-handwriting text-2xl text-muted animate-pulse">
          A little December magic ♡
        </p>
      </section>
    );
  }

  /* =====================================
     QUESTIONS EXPERIENCE
  ===================================== */

  return (
    <section className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-5 pt-36 pb-12">

      <div className="w-full max-w-lg">

        {/* Chapter indicator */}

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-7"
        >
          <p className="text-[10px] tracking-[0.35em] text-accent">
            CHAPTER TWO
          </p>

          <h1 className="font-heading text-4xl md:text-5xl mt-3">
            A few little questions
          </h1>

          <p className="font-handwriting text-xl md:text-2xl text-muted mt-2">
            Before I tell you everything...
          </p>
        </motion.div>

        {/* =====================================
            QUESTION PROGRESS
        ===================================== */}

        <div className="mb-7">

          <div className="flex items-center justify-between mb-3">

            <p className="text-xs text-muted">
              Question {step + 1} of {totalQuestions}
            </p>

            <p className="text-xs text-accent tabular-nums">
              {Math.round(progress)}%
            </p>

          </div>

          <div
            role="progressbar"
            aria-label="Question progress"
            aria-valuenow={step + 1}
            aria-valuemin={0}
            aria-valuemax={totalQuestions}
            className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden"
          >
            <motion.div
              initial={false}
              animate={{
                width: `${progress}%`,
              }}
              transition={{
                duration: 0.5,
                ease: "easeInOut",
              }}
              className="h-full rounded-full bg-accent"
            />
          </div>

          {/* Question indicators */}

          <div className="flex items-center justify-center gap-2 mt-4">
            {questions.map((item, index) => (
              <motion.div
                key={item.id}
                animate={{
                  width: index === step ? 20 : 6,
                }}
                className={`h-1.5 rounded-full ${
                  index <= step
                    ? "bg-accent"
                    : "bg-white/15"
                }`}
              />
            ))}
          </div>
        </div>

        {/* =====================================
            ANIMATED QUESTION CARD
        ===================================== */}

        <div className="relative">

          <AnimatePresence
            mode="wait"
            custom={direction}
          >
            <QuestionCard
              key={question.id}
              question={question}
              step={step}
              answer={answer}
              direction={direction}
              onAnswer={handleAnswer}
            />
          </AnimatePresence>

        </div>

        {/* =====================================
            SUBMISSION ERROR
        ===================================== */}

        <AnimatePresence>
          {error && isLastQuestion && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              role="alert"
              className="mt-4 flex items-start gap-3 rounded-xl border border-red-400/20 bg-red-500/10 p-4 text-sm text-red-200"
            >
              <AlertCircle
                size={18}
                className="shrink-0 mt-0.5"
              />

              <div>
                <p>{error}</p>

                <p className="text-xs opacity-70 mt-1">
                  Your answers are still saved on this
                  device. You can retry or continue.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* =====================================
            NAVIGATION
        ===================================== */}

        <div className="flex items-center justify-between gap-3 mt-7">

          {/* Previous button */}

          <motion.button
            type="button"
            onClick={handlePrevious}
            disabled={isSubmitting}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 rounded-xl border border-accent/20 bg-white/5 px-4 py-3 text-sm text-muted hover:bg-white/10 cursor-pointer disabled:opacity-40"
          >
            <ArrowLeft size={16} />

            {step === 0 ? "Back" : "Previous"}
          </motion.button>

          {/* Next or submit button */}

          {!isLastQuestion ? (
            <motion.button
              type="button"
              onClick={handleNext}
              disabled={!canContinue}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 rounded-xl bg-primary border border-accent/20 px-5 py-3 text-sm text-foreground cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {!question.required &&
              !answer.trim()
                ? "Skip"
                : "Next"}

              <ArrowRight size={16} />
            </motion.button>
          ) : (
            <motion.button
              type="button"
              onClick={handleSubmit}
              disabled={!canContinue || isSubmitting}
              whileTap={{ scale: 0.96 }}
              className="flex items-center justify-center gap-2 rounded-xl bg-primary border border-accent/20 px-4 py-3 text-xs md:text-sm text-foreground cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle
                    size={16}
                    className="animate-spin"
                  />

                  Sending...
                </>
              ) : (
                <>
                  <Send size={15} />

                 continue
                </>
              )}
            </motion.button>
          )}

        </div>

        {/* =====================================
            FINAL QUESTION SHARING OPTIONS
        ===================================== */}

        {isLastQuestion && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-5 text-center space-y-3"
          >
            <p className="text-[11px] text-muted/75 leading-relaxed">
              Sending your answers will share them
              privately with Subhro. ♡
            </p>

            <button
              type="button"
              onClick={handleContinuePrivately}
              disabled={!canContinue || isSubmitting}
              className="text-xs text-muted underline underline-offset-4 cursor-pointer disabled:opacity-40"
            >
              Continue without sharing
            </button>
          </motion.div>
        )}

        {/* Decorative footer */}

        <div className="flex flex-col items-center mt-8">

          <Heart
            size={15}
            strokeWidth={1.3}
            className="text-accent/60"
          />

          <p className="font-handwriting text-lg text-muted/60 mt-2">
            Take your time, Taanu.
          </p>

        </div>

      </div>
    </section>
  );
}