"use client";

import { useState, useRef } from "react";

import { motion } from "motion/react";

import {
  Heart,
  Check,
  Send,
  LoaderCircle,
} from "lucide-react";

type Decision = "yes" | "no" | "unsure";

interface EndingResponseProps {
  letterOpened: boolean;
}

const options: {
  value: Decision;
  label: string;
}[] = [
  {
    value: "yes",
    label: "Yes, I'm looking forward to it ❤️",
  },
  {
    value: "no",
    label: "I need a little more time",
  },
  
];

export default function EndingResponse({
  letterOpened,
}: EndingResponseProps) {
  const [decision, setDecision] =
    useState<Decision | null>(null);

  const [message, setMessage] = useState("");

  const [shareLetterStatus, setShareLetterStatus] =
    useState(false);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [submitted, setSubmitted] =
    useState(false);

  const [error, setError] = useState("");

  const submittingRef = useRef(false);

  const handleSubmit = async () => {
    if (!decision || submittingRef.current) return;

    submittingRef.current = true;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/ending", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          decision,
          message,
          shareResponse: true,
          shareLetterStatus,

          letterOpened: shareLetterStatus
            ? letterOpened
            : null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to send response."
        );
      }

      setSubmitted(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm mx-auto rounded-2xl border border-accent/20 bg-white/5 p-6 text-center"
      >
        <Heart
          size={28}
          strokeWidth={1.2}
          className="text-accent mx-auto"
        />

        <h2 className="font-handwriting text-3xl mt-4">
          Thank you, Taanu. ♡
        </h2>

        <p className="text-sm text-muted/80 mt-3">
          Your response has been sent.
          Whatever your heart chooses,
          I'll respect it.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative z-20 w-full max-w-sm mx-auto rounded-2xl border border-accent/15 bg-white/5 backdrop-blur-md p-5 mt-8"
    >
      {/* Heading */}

      <div className="text-center mb-5">
        <Heart
          size={18}
          strokeWidth={1.2}
          className="mx-auto text-accent"
        />

        <h2 className="font-handwriting text-3xl mt-3">
          If you'd like to tell me...
        </h2>

        <p className="text-xs text-muted/70 mt-2">
          You don't have to decide tonight.
        </p>
      </div>

      {/* Decision options */}

      <div
        role="group"
        aria-label="Your response"
        className="space-y-3"
      >
        {options.map((option) => {
          const selected =
            decision === option.value;

          return (
            <motion.button
              key={option.value}
              type="button"
              whileTap={{ scale: 0.98 }}
              disabled={isSubmitting}
              aria-pressed={selected}
              onClick={() =>
                setDecision(option.value)
              }
              className={`w-full flex items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm transition-colors cursor-pointer ${
                selected
                  ? "bg-primary/30 border-accent/60"
                  : "bg-white/5 border-white/10 hover:border-accent/30"
              }`}
            >
              {option.label}

              <div
                className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                  selected
                    ? "bg-accent border-accent"
                    : "border-muted/30"
                }`}
              >
                {selected && (
                  <Check
                    size={11}
                    className="text-background"
                  />
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Optional message */}

      <div className="mt-5">
        <label
          htmlFor="ending-message"
          className="text-xs text-muted"
        >
          Anything you'd like to say?
        </label>

        <textarea
          id="ending-message"
          value={message}
          disabled={isSubmitting}
          maxLength={1000}
          onChange={(event) =>
            setMessage(event.target.value)
          }
          placeholder="Only if you want to..."
          rows={3}
          className="w-full mt-2 resize-none rounded-xl border border-accent/15 bg-background/30 p-3 text-sm outline-none focus:border-accent/50 placeholder:text-muted/40"
        />
      </div>

      {/* Optional letter status sharing */}

      <label className="flex items-start gap-2 mt-4 cursor-pointer">
        <input
          type="checkbox"
          checked={shareLetterStatus}
          disabled={isSubmitting}
          onChange={(event) =>
            setShareLetterStatus(
              event.target.checked
            )
          }
          className="accent-accent mt-0.5"
        />

        <span className="text-[11px] text-muted/80">
          Also share whether I've opened the
          last letter.
        </span>
      </label>

      {/* Submit response */}

      <motion.button
        type="button"
        disabled={!decision || isSubmitting}
        onClick={() => void handleSubmit()}
        whileTap={{ scale: 0.97 }}
        className="w-full rounded-xl bg-primary border border-accent/20 py-3 mt-5 flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-40"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle
              size={15}
              className="animate-spin"
            />
            Sending...
          </>
        ) : (
          <>
            <Send size={14} />
            Send my response to Subhro
          </>
        )}
      </motion.button>

      {error && (
        <p
          role="alert"
          className="text-xs text-red-300 mt-3"
        >
          {error}
        </p>
      )}

      <p className="font-handwriting text-lg text-muted/60 text-center mt-4">
        Whatever your heart chooses. ♡
      </p>
    </motion.section>
  );
}