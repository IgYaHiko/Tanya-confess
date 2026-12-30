"use client";

import { useState } from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { Mail } from "lucide-react";

import RejectionLetter from "@/components/screens/RejectionLetter";

interface PuppyProps {
  happy?: boolean;
}

interface EndingPuppiesProps {
  onLetterOpened?: () => void;
}

/* =====================================
   ANIMATED PUPPY CHARACTER
===================================== */

const Puppy = ({ happy = false }: PuppyProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 180 170"
      aria-hidden="true"
      className="w-full h-auto overflow-visible"
    >
      {/* Animated tail */}

      <motion.path
        d="M128 127 Q166 130 155 96"
        stroke="#ad795f"
        strokeWidth="15"
        fill="none"
        strokeLinecap="round"
        animate={
          reduceMotion
            ? {}
            : {
                rotate: happy
                  ? [-18, 22, -18]
                  : [-5, 5, -5],
              }
        }
        transition={{
          duration: happy ? 0.45 : 2,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "128px 127px",
          transformBox: "view-box",
        }}
      />

      {/* Body */}

      <ellipse
        cx="90"
        cy="123"
        rx="43"
        ry="39"
        fill={happy ? "#dda66e" : "#e2c5a5"}
      />

      {/* Belly */}

      <ellipse
        cx="90"
        cy="132"
        rx="27"
        ry="28"
        fill="#f8e9d4"
      />

      {/* Left paw */}

      <ellipse
        cx="63"
        cy="158"
        rx="18"
        ry="12"
        fill="#f5e6d0"
      />

      {/* Right paw */}

      <ellipse
        cx="117"
        cy="158"
        rx="18"
        ry="12"
        fill="#f5e6d0"
      />

      {/* Animated head */}

      <motion.g
        animate={
          reduceMotion
            ? {}
            : {
                rotate: happy
                  ? [-3, 3, -3]
                  : [-5, 2, -5],

                y: happy
                  ? [0, -4, 0]
                  : [0, -1, 0],
              }
        }
        transition={{
          duration: happy ? 2 : 3.5,
          repeat: reduceMotion ? 0 : Infinity,
          ease: "easeInOut",
        }}
        style={{
          transformOrigin: "90px 95px",
          transformBox: "view-box",
        }}
      >
        {/* Left floppy ear */}

        <motion.ellipse
          cx="35"
          cy="56"
          rx="19"
          ry="37"
          fill="#ad795f"
          animate={
            reduceMotion
              ? { rotate: 23 }
              : { rotate: [23, 30, 23] }
          }
          transition={{
            duration: 2,
            repeat: reduceMotion ? 0 : Infinity,
          }}
          style={{
            transformOrigin: "35px 30px",
            transformBox: "view-box",
          }}
        />

        {/* Right floppy ear */}

        <motion.ellipse
          cx="145"
          cy="56"
          rx="19"
          ry="37"
          fill="#ad795f"
          animate={
            reduceMotion
              ? { rotate: -23 }
              : { rotate: [-23, -30, -23] }
          }
          transition={{
            duration: 2,
            repeat: reduceMotion ? 0 : Infinity,
          }}
          style={{
            transformOrigin: "145px 30px",
            transformBox: "view-box",
          }}
        />

        {/* Face */}

        <ellipse
          cx="90"
          cy="61"
          rx="56"
          ry="48"
          fill={happy ? "#e6b27b" : "#f1d8b7"}
        />

        {/* Forehead patch */}

        <ellipse
          cx="90"
          cy="29"
          rx="17"
          ry="13"
          fill="#f5e6d0"
          opacity="0.6"
        />

        {/* Muzzle */}

        <ellipse
          cx="90"
          cy="80"
          rx="34"
          ry="25"
          fill="#fff0dc"
        />

        {/* Blushing cheeks */}

        <ellipse
          cx="52"
          cy="72"
          rx="10"
          ry="5"
          fill="#e9a3a5"
          opacity="0.7"
        />

        <ellipse
          cx="128"
          cy="72"
          rx="10"
          ry="5"
          fill="#e9a3a5"
          opacity="0.7"
        />

        {/* Facial expressions */}

        {happy ? (
          <>
            {/* Happy eyes */}

            <path
              d="M56 54 Q66 40 76 54"
              stroke="#56362c"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />

            <path
              d="M104 54 Q114 40 124 54"
              stroke="#56362c"
              strokeWidth="4"
              fill="none"
              strokeLinecap="round"
            />

            {/* Happy open mouth */}

            <path
              d="M72 79 Q90 110 108 79"
              fill="#56362c"
            />

            {/* Tongue */}

            <motion.ellipse
              cx="90"
              cy="96"
              rx="9"
              ry="7"
              fill="#e99da7"
              animate={
                reduceMotion
                  ? {}
                  : {
                      scaleY: [1, 0.85, 1],
                    }
              }
              transition={{
                duration: 1,
                repeat: reduceMotion ? 0 : Infinity,
              }}
            />
          </>
        ) : (
          <>
            {/* Gentle blinking eyes */}

            <motion.g
              animate={
                reduceMotion
                  ? {}
                  : {
                      scaleY: [1, 1, 0.08, 1, 1],
                    }
              }
              transition={{
                duration: 4.5,
                times: [0, 0.75, 0.8, 0.85, 1],
                repeat: reduceMotion ? 0 : Infinity,
              }}
              style={{
                transformOrigin: "90px 54px",
                transformBox: "view-box",
              }}
            >
              <ellipse
                cx="65"
                cy="54"
                rx="5"
                ry="8"
                fill="#56362c"
              />

              <ellipse
                cx="115"
                cy="54"
                rx="5"
                ry="8"
                fill="#56362c"
              />

              <circle
                cx="66"
                cy="51"
                r="1.8"
                fill="#fff"
              />

              <circle
                cx="116"
                cy="51"
                r="1.8"
                fill="#fff"
              />
            </motion.g>

            {/* Gentle smile */}

            <path
              d="M76 80 Q90 94 104 80"
              stroke="#56362c"
              strokeWidth="2.5"
              fill="none"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Nose */}

        <ellipse
          cx="90"
          cy="72"
          rx="10"
          ry="7"
          fill="#56362c"
        />

        <ellipse
          cx="87"
          cy="69"
          rx="3"
          ry="1.8"
          fill="#ffffff"
          opacity="0.4"
        />

        {/* Collar */}

        <path
          d="M53 107 Q90 123 127 107"
          stroke="#a62d46"
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
        />

        {/* Golden pendant */}

        <circle
          cx="90"
          cy="119"
          r="8"
          fill="#d8b486"
        />

        <path
          d="M90 123 C82 117 86 113 90 117 C94 113 98 117 90 123"
          fill="#722f37"
        />
      </motion.g>

      {/* Left puppy holding a little envelope */}

      {!happy && (
        <motion.g
          animate={
            reduceMotion
              ? {}
              : {
                  rotate: [-3, 3, -3],
                }
          }
          transition={{
            duration: 3,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
          style={{
            transformOrigin: "90px 142px",
            transformBox: "view-box",
          }}
        >
          {/* Envelope body */}

          <rect
            x="62"
            y="130"
            width="56"
            height="33"
            rx="3"
            fill="#f8efe6"
            stroke="#c9a66b"
            strokeWidth="1"
          />

          {/* Envelope folds */}

          <path
            d="M62 163 L90 143 L118 163"
            fill="none"
            stroke="#d8b486"
            strokeWidth="0.8"
          />

          {/* Envelope flap */}

          <path
            d="M62 130 L90 151 L118 130"
            fill="#f5e6d0"
            stroke="#c9a66b"
            strokeWidth="0.8"
          />

          {/* Wax seal */}

          <circle
            cx="90"
            cy="150"
            r="6"
            fill="#a62d46"
          />

          <path
            d="M90 153 C84 149 87 146 90 149 C93 146 96 149 90 153"
            fill="#e7b5b8"
          />
        </motion.g>
      )}
    </motion.svg>
  );
};

/* =====================================
   FLOATING HEARTS
===================================== */

const FloatingHearts = () => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) return null;

  return (
    <div className="absolute inset-0 pointer-events-none">

      {Array.from({ length: 4 }).map((_, index) => (
        <motion.span
          key={index}
          initial={{
            opacity: 0,
            y: 10,
            scale: 0.5,
          }}
          animate={{
            opacity: [0, 0.9, 0],
            y: [10, -25, -65],
            x: [0, index % 2 === 0 ? -8 : 8],
            scale: [0.5, 1, 0.7],
          }}
          transition={{
            duration: 3,
            delay: index * 0.8,
            repeat: Infinity,
            ease: "easeOut",
          }}
          style={{
            left: `${20 + index * 18}%`,
            top: "25%",
          }}
          className="absolute text-muted text-sm md:text-xl"
        >
          ♥
        </motion.span>
      ))}

    </div>
  );
};

/* =====================================
   SPEECH BUBBLE
===================================== */

interface SpeechBubbleProps {
  happy?: boolean;
  onOpenLetter?: () => void;
  isLetterOpen?: boolean;
}

const SpeechBubble = ({
  happy = false,
  onOpenLetter,
  isLetterOpen = false,
}: SpeechBubbleProps) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: reduceMotion ? 1 : 0.8,
        y: reduceMotion ? 0 : 10,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
      }}
      transition={{
        delay: reduceMotion ? 0 : happy ? 2 : 3.5,
        duration: 0.6,
      }}
      className="relative w-full rounded-xl md:rounded-2xl bg-[#f5e6d0] px-3 py-3 md:px-5 md:py-4 shadow-xl border border-[#d8b486]/50 text-center"
    >

      {happy ? (
        <>
          {/* RIGHT PUPPY MESSAGE */}

          <p className="font-handwriting text-lg md:text-2xl font-bold text-[#a62d46]">
            If it&apos;s a YESSS!
          </p>

          <p className="font-body text-[10px] md:text-xs leading-relaxed text-[#56363c] mt-1.5">
            Call Subhro at{" "}
            <strong>11:55 PM</strong>.
            I know you&apos;re busy, but even a
            minute together would be enough
            for me!
            I&apos;ll be waiting for your call. ♡
          </p>
        </>
      ) : (
        <>
          {/* LEFT PUPPY MESSAGE */}

          <p className="font-handwriting text-lg md:text-2xl font-bold text-[#722f37]">
            If it&apos;s a no...
          </p>

          <p className="font-body text-[10px] md:text-xs leading-relaxed text-[#56363c] mt-1.5">
            That&apos;s okay too, Taanu.
            He left you one last little letter.
            Open it whenever you feel ready. ♡
          </p>

          {/* Open letter button */}

          <motion.button
            type="button"
            onClick={onOpenLetter}
            aria-haspopup="dialog"
            aria-expanded={isLetterOpen}
            whileHover={{
              scale: reduceMotion ? 1 : 1.04,
            }}
            whileTap={{
              scale: reduceMotion ? 1 : 0.95,
            }}
            className="relative z-10 pointer-events-auto touch-manipulation mx-auto mt-3 flex items-center justify-center gap-1.5 bg-[#a62d46] text-[#f8efe6] rounded-lg px-3 py-2 text-[10px] md:text-xs cursor-pointer shadow-md"
          >
            <Mail size={13} />

            Open letter

          </motion.button>
        </>
      )}

      {/* Speech bubble arrow */}

      <div
        className={`absolute -bottom-[7px] w-3.5 h-3.5 rotate-45 bg-[#f5e6d0] border-b border-r border-[#d8b486]/50 ${
          happy
            ? "right-[30%]"
            : "left-[30%]"
        }`}
      />

    </motion.div>
  );
};

/* =====================================
   FIXED BOTTOM PUPPIES
===================================== */

export default function EndingPuppies({
  onLetterOpened,
}: EndingPuppiesProps) {
  const reduceMotion = useReducedMotion();

  const [isLetterOpen, setIsLetterOpen] =
    useState(false);

  /* =====================================
     OPEN PERSONAL LETTER
  ===================================== */

  const handleOpenLetter = () => {
    // Open the existing letter modal.

    setIsLetterOpen(true);

    // Notify the parent Ending component.
    // This only updates local React state.
    // No Firebase request is made here.

    onLetterOpened?.();
  };

  /* Close personal letter */

  const handleCloseLetter = () => {
    setIsLetterOpen(false);
  };

  return (
    <>
      {/* Fixed bottom puppy container */}

      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30">

        {/* LEFT PUPPY */}

        <motion.div
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : -100,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
            delay: reduceMotion ? 0 : 1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute bottom-0 left-2 md:left-8 lg:left-12 flex flex-col items-start w-[43vw] max-w-[155px] md:max-w-[220px]"
        >

          {/* Left dialogue */}

          <SpeechBubble
            onOpenLetter={handleOpenLetter}
            isLetterOpen={isLetterOpen}
          />

          {/* Puppy holding the envelope */}

          <div className="w-[100px] sm:w-[125px] md:w-[165px] lg:w-[180px] mt-2">

            <Puppy />

          </div>

        </motion.div>

        {/* RIGHT PUPPY */}

        <motion.div
          initial={{
            opacity: 0,
            x: reduceMotion ? 0 : 100,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1.2,
            delay: reduceMotion ? 0 : 0.5,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute bottom-0 right-2 md:right-8 lg:right-12 flex flex-col items-end w-[43vw] max-w-[155px] md:max-w-[220px]"
        >

          {/* Right dialogue */}

          <SpeechBubble happy />

          {/* Happy puppy */}

          <div className="relative w-[100px] sm:w-[125px] md:w-[165px] lg:w-[180px] mt-2">

            <FloatingHearts />

            <Puppy happy />

          </div>

        </motion.div>

      </div>

      {/* Personal letter modal */}

      <RejectionLetter
        isOpen={isLetterOpen}
        onClose={handleCloseLetter}
      />

    </>
  );
}