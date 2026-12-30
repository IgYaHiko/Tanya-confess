"use client";

import { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Heart,
  ArrowLeft,
} from "lucide-react";

import EndingPuppies from "@/components/effects/EndingPuppies";
import EndingResponse from "@/components/screens/EndingResponse";

/* =====================================
   VINTAGE MIDNIGHT CLOCK
===================================== */

const MidnightClock = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative w-32 h-32 md:w-44 md:h-44 mx-auto">

      {/* Background glow */}

      <motion.div
        animate={
          reduceMotion
            ? { opacity: 0.4 }
            : {
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.15, 1],
              }
        }
        transition={{
          duration: 5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-4 rounded-full bg-primary/30 blur-3xl"
      />

      <svg
        viewBox="0 0 200 200"
        className="relative w-full h-full"
        role="img"
        aria-label="A symbolic clock showing eleven fifty-five"
      >

        {/* Outer ring */}

        <circle
          cx="100"
          cy="100"
          r="97"
          fill="none"
          stroke="#d8b486"
          strokeOpacity="0.15"
        />

        {/* Clock face */}

        <circle
          cx="100"
          cy="100"
          r="88"
          fill="#210d15"
          fillOpacity="0.35"
          stroke="#d8b486"
          strokeOpacity="0.5"
          strokeWidth="0.8"
        />

        {/* Minute markers */}

        {Array.from({ length: 60 }).map(
          (_, index) => {
            const angle =
              (index * Math.PI) / 30;

            const major = index % 5 === 0;

            const innerRadius =
              major ? 74 : 80;

            return (
              <line
                key={index}
                x1={
                  100 +
                  Math.sin(angle) * innerRadius
                }
                y1={
                  100 -
                  Math.cos(angle) * innerRadius
                }
                x2={
                  100 + Math.sin(angle) * 84
                }
                y2={
                  100 - Math.cos(angle) * 84
                }
                stroke="#d8b486"
                strokeWidth={major ? 1.5 : 0.6}
                opacity={major ? 0.8 : 0.3}
              />
            );
          }
        )}

        {/* Roman numerals */}

        {["XII", "III", "VI", "IX"].map(
          (number, index) => {
            const angle =
              (index * Math.PI) / 2;

            return (
              <text
                key={number}
                x={100 + Math.sin(angle) * 61}
                y={104 - Math.cos(angle) * 61}
                textAnchor="middle"
                fill="#e7b5b8"
                fontSize="11"
                className="font-heading"
              >
                {number}
              </text>
            );
          }
        )}

        {/* Hour hand */}

        <motion.g
          initial={{
            rotate: reduceMotion ? 357.5 : 270,
          }}
          animate={{
            rotate: 357.5,
          }}
          transition={{
            duration: reduceMotion ? 0 : 3,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformOrigin: "100px 100px",
            transformBox: "view-box",
          }}
        >
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="57"
            stroke="#f8efe6"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Minute hand */}

        <motion.g
          initial={{
            rotate: reduceMotion ? 330 : 0,
          }}
          animate={{
            rotate: 330,
          }}
          transition={{
            duration: reduceMotion ? 0 : 3.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            transformOrigin: "100px 100px",
            transformBox: "view-box",
          }}
        >
          <line
            x1="100"
            y1="100"
            x2="100"
            y2="33"
            stroke="#d8b486"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Clock centre */}

        <circle
          cx="100"
          cy="100"
          r="4"
          fill="#d8b486"
        />

        <circle
          cx="100"
          cy="100"
          r="1.5"
          fill="#f8efe6"
        />

      </svg>

    </div>
  );
};

/* =====================================
   ENDING SCREEN
===================================== */

interface EndingProps {
  onPrevious: () => void;
}

const Ending = ({
  onPrevious,
}: EndingProps) => {
  const reduceMotion = useReducedMotion();

  /* Local letter-opening state */

  const [letterOpened, setLetterOpened] =
    useState(false);

  const handleLetterOpened = () => {
    setLetterOpened(true);
  };

  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 1.2,
        }}
        className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-5 pt-24 pb-[280px] md:pb-[340px]"
      >

        <div className="w-full max-w-lg mx-auto text-center">

          {/* Chapter title */}

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              duration: reduceMotion ? 0 : 1,
            }}
            className="text-[9px] md:text-[10px] tracking-[0.4em] text-accent"
          >
            THE LAST FIVE MINUTES
          </motion.p>

          {/* Vintage clock */}

          <motion.div
            initial={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.85,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1.5,
            }}
            className="mt-5 md:mt-7"
          >
            <MidnightClock />
          </motion.div>

          {/* Symbolic time */}

          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: reduceMotion ? 0 : 1.8,
              duration: reduceMotion ? 0 : 1,
            }}
            className="mt-4"
          >

            <div className="flex items-baseline justify-center gap-2">

              <h1 className="font-heading text-5xl md:text-7xl font-light tabular-nums">
                11:55
              </h1>

              <span className="text-xs tracking-widest text-accent">
                PM
              </span>

            </div>

            <p className="text-[9px] tracking-[0.3em] text-accent/70 mt-2">
              31 DECEMBER 2026
            </p>

          </motion.div>

          {/* Decorative divider */}

          <div className="flex items-center justify-center gap-4 my-5 md:my-7">

            <div className="w-12 h-px bg-accent/20" />

            <Heart
              size={13}
              strokeWidth={1}
              className="text-muted/70"
            />

            <div className="w-12 h-px bg-accent/20" />

          </div>

          {/* Final metaphor */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 2.6,
              duration: reduceMotion ? 0 : 1.2,
            }}
          >

            <h2 className="font-heading text-3xl md:text-5xl leading-tight">
              Between two years,
            </h2>

            <p className="font-handwriting text-3xl md:text-4xl text-muted mt-1">
              perhaps a beginning.
            </p>

          </motion.div>

          {/* Personal message */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 3.5,
              duration: reduceMotion ? 0 : 1.2,
            }}
            className="max-w-xs md:max-w-sm mx-auto mt-5"
          >

            <p className="font-heading text-lg md:text-xl leading-relaxed text-foreground/80">
              Of all the ways I could begin another
              year, hearing your voice is the one
              I would choose.
            </p>

            <p className="font-heading text-base md:text-lg text-muted/70 leading-relaxed mt-3">
              But whatever your heart decides,
              I hope your new year is beautiful.
            </p>

          </motion.div>

          {/* Closing */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 4.5,
              duration: reduceMotion ? 0 : 1.2,
            }}
            className="mt-5 md:mt-7"
          >

            <p className="font-handwriting text-2xl md:text-3xl text-accent">
              To whatever comes next. ♡
            </p>

            <p className="font-handwriting text-lg text-muted/50 mt-2">
              With love, Subhro
            </p>

          </motion.div>

          {/* =====================================
              FINAL RESPONSE COMPONENT
          ===================================== */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 5,
              duration: reduceMotion ? 0 : 1,
            }}
            className="mt-8"
          >

            <EndingResponse
              letterOpened={letterOpened}
            />

          </motion.div>

          {/* Replay voice note */}

          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
              delay: reduceMotion ? 0 : 5.5,
              duration: reduceMotion ? 0 : 1,
            }}
            onClick={onPrevious}
            className="inline-flex items-center gap-2 mt-6 text-[11px] text-muted/50 hover:text-muted cursor-pointer transition-colors"
          >

            <ArrowLeft size={13} />

            Hear my voice again

          </motion.button>

        </div>

      </motion.section>

      {/* Fixed bottom animated puppies */}

      <EndingPuppies
        onLetterOpened={handleLetterOpened}
      />

    </>
  );
};

export default Ending;