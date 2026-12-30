"use client";

import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  Heart,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Feather,
} from "lucide-react";

import Link from "next/link";
import { confession } from "@/data/confession";
import { useExperience } from "@/components/providers/ExperienceProvider";

interface ConfessionProps {
  onPrevious: () => void;
}

/* Writing speed in milliseconds */

const WRITING_SPEED = 35;

/* Prepare the complete letter */

const letterBlocks = [
  {
    text: `Dear ${confession.recipient},`,
    className:
      "font-handwriting text-4xl md:text-5xl text-[#722f37] mt-6 mb-8",
  },

  ...confession.paragraphs.map((paragraph) => ({
    text: paragraph,
    className:
      "font-handwriting text-[23px] md:text-[27px] leading-[1.65] text-[#56363c] mb-5",
  })),

  {
    text: confession.signature,
    className:
      "font-handwriting text-2xl text-[#97725d] text-right mt-8",
  },

  {
    text: confession.sender,
    className:
      "font-handwriting text-4xl text-[#722f37] text-right mt-2 mb-4",
  },
];

const totalCharacters = letterBlocks.reduce(
  (total, block) => total + block.text.length,
  0
);

/* Vintage fountain pen */

const FountainPen = () => {
  return (
    <svg
      width="125"
      height="34"
      viewBox="0 0 125 34"
      fill="none"
      aria-hidden="true"
      className="drop-shadow-lg"
    >
      <defs>
        <linearGradient id="pen-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#793944" />
          <stop offset="45%" stopColor="#42151e" />
          <stop offset="100%" stopColor="#210d15" />
        </linearGradient>

        <linearGradient id="pen-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4dba9" />
          <stop offset="50%" stopColor="#c9a66b" />
          <stop offset="100%" stopColor="#927044" />
        </linearGradient>
      </defs>

      {/* Gold nib */}

      <path
        d="M0 26 L22 11 L22 29 Z"
        fill="url(#pen-gold)"
        stroke="#927044"
        strokeWidth="0.7"
      />

      <path
        d="M0 26 L17 20"
        stroke="#68452e"
        strokeWidth="0.8"
      />

      <circle
        cx="16"
        cy="20"
        r="1.8"
        fill="#68452e"
      />

      {/* Gold connector */}

      <rect
        x="22"
        y="10"
        width="13"
        height="21"
        rx="3"
        fill="url(#pen-gold)"
      />

      {/* Burgundy body */}

      <rect
        x="34"
        y="9"
        width="86"
        height="23"
        rx="11"
        fill="url(#pen-body)"
      />

      {/* Body reflection */}

      <path
        d="M42 13 H109"
        stroke="#d699a0"
        strokeWidth="2"
        opacity="0.4"
        strokeLinecap="round"
      />

      {/* Decorative gold ring */}

      <rect
        x="99"
        y="9"
        width="5"
        height="23"
        fill="url(#pen-gold)"
      />

      {/* Pen clip */}

      <path
        d="M113 7 H82 Q77 7 77 12"
        stroke="#d8b486"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
};

const Confession = ({
  onPrevious,
}: ConfessionProps) => {
  const reduceMotion = useReducedMotion();
  const { playSound } = useExperience();

  const [writtenCount, setWrittenCount] = useState(0);

  const paperRef = useRef<HTMLElement>(null);
  const penRef = useRef<HTMLDivElement>(null);

  const blockRefs = useRef<
    (HTMLParagraphElement | null)[]
  >([]);

  const countRef = useRef(0);

  const visibleCount = reduceMotion
    ? totalCharacters
    : writtenCount;

  const isComplete =
    visibleCount >= totalCharacters;

  /* Reveal the ink and position the pen */

  const drawInk = useCallback((count: number) => {
    const paper = paperRef.current;
    const pen = penRef.current;

    if (!paper || !pen) return;

    let remaining = count;

    const paperRect = paper.getBoundingClientRect();

    let penX = 0;
    let penY = 0;
    let penPositionFound = false;

    letterBlocks.forEach((block, index) => {
      const element = blockRefs.current[index];

      if (!element) return;

      const visible = Math.max(
        0,
        Math.min(remaining, block.text.length)
      );

      remaining -= visible;

      /* Hide unwritten paragraphs */

      if (visible === 0) {
        element.style.clipPath =
          "inset(0 100% 0 0)";

        return;
      }

      const textNode = element.firstChild;

      if (!textNode) return;

      /* Locate the currently written character */

      const range = document.createRange();

      range.setStart(textNode, 0);
      range.setEnd(textNode, visible);

      const rects = range.getClientRects();

      const lastRect = rects[rects.length - 1];

      if (!lastRect) return;

      const blockRect =
        element.getBoundingClientRect();

      const lineTop = Math.max(
        0,
        lastRect.top - blockRect.top
      );

      const lineBottom = Math.min(
        blockRect.height,
        lastRect.bottom - blockRect.top + 2
      );

      const inkRight = Math.max(
        0,
        Math.min(
          blockRect.width,
          lastRect.right - blockRect.left + 1
        )
      );

      /* Reveal previous lines and current handwriting */

      if (visible === block.text.length) {
        element.style.clipPath = "none";
      } else {
        element.style.clipPath = `
          polygon(
            0 0,
            100% 0,
            100% ${lineTop}px,
            ${inkRight}px ${lineTop}px,
            ${inkRight}px ${lineBottom}px,
            0 ${lineBottom}px
          )
        `;
      }

      /* Position pen at the end of the ink */

      penX = lastRect.right - paperRect.left;

      penY =
        lastRect.bottom -
        paperRect.top -
        5;

      penPositionFound = true;
    });

    if (
      penPositionFound &&
      count < totalCharacters
    ) {
      pen.style.visibility = "visible";

      pen.style.transform = `
        translate3d(${penX}px, ${penY}px, 0)
      `;
    } else {
      pen.style.visibility = "hidden";
    }
  }, []);

  /* Update the handwriting before browser paint */

  useLayoutEffect(() => {
    countRef.current = visibleCount;
    drawInk(visibleCount);
  }, [visibleCount, drawInk]);

  /* Recalculate after resizing or loading fonts */

  useEffect(() => {
    const paper = paperRef.current;

    if (!paper) return;

    const update = () => {
      drawInk(countRef.current);
    };

    const observer = new ResizeObserver(update);

    observer.observe(paper);

    window.addEventListener("resize", update);

    let mounted = true;

    document.fonts.ready.then(() => {
      if (mounted) update();
    });

    return () => {
      mounted = false;

      observer.disconnect();

      window.removeEventListener(
        "resize",
        update
      );
    };
  }, [drawInk]);

  /* Real-time writing sequence */

  useEffect(() => {
    if (
      reduceMotion ||
      writtenCount >= totalCharacters
    ) {
      return;
    }

    const allText = letterBlocks
      .map((block) => block.text)
      .join("");

    const currentCharacter =
      allText[writtenCount - 1] ?? "";

    /* Natural pauses like real handwriting */

    let delay = WRITING_SPEED;

    if (currentCharacter === ",") {
      delay = 130;
    }

    if (
      [".", "!", "?"].includes(currentCharacter)
    ) {
      delay = 260;
    }

    const timer = window.setTimeout(() => {
      setWrittenCount((previous) =>
        Math.min(previous + 1, totalCharacters)
      );
    }, delay);

    return () => window.clearTimeout(timer);
  }, [writtenCount, reduceMotion]);

  /* Reveal entire letter immediately */

  const finishWriting = () => {
    setWrittenCount(totalCharacters);
  };

  /* Replay handwriting */

  const replayWriting = () => {
    setWrittenCount(0);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
      }}
      className="relative z-10 min-h-dvh flex flex-col items-center justify-center px-5 pt-36 pb-16"
    >
      {/* Chapter heading */}

      <div className="text-center mb-10">

        <p className="text-accent text-[10px] tracking-[0.4em]">
          SOMETHING UNSPOKEN
        </p>

        <h1 className="font-heading text-4xl md:text-6xl mt-4">
          From my heart.
        </h1>

        <p className="font-handwriting text-muted text-2xl mt-2">
          A little letter, just for you.
        </p>

      </div>

      {/* Writing status */}

      <div className="w-full max-w-xl flex items-center justify-between mb-4">

        <div className="flex items-center gap-2">

          <Feather
            size={15}
            className="text-accent"
          />

          <span className="text-[10px] tracking-widest text-muted/70">
            {isComplete
              ? "WRITTEN WITH LOVE"
              : "WRITING FROM MY HEART..."}
          </span>

        </div>

        {!isComplete && (
          <button
            type="button"
            onClick={finishWriting}
            className="text-xs text-accent/70 hover:text-accent cursor-pointer"
          >
            Read full letter
          </button>
        )}

      </div>

      {/* Vintage paper */}

      <article
        ref={paperRef}
        className="relative w-full max-w-3xl confession-paper rounded-sm px-7 py-10 md:px-12 md:py-12"
      >
        {/* Decorative border */}

        <div className="absolute inset-3 border border-[#9d7755]/35 pointer-events-none" />

        {/* Letter date */}

        <p className="relative text-right font-heading text-sm text-[#97725d]">
          {confession.date}
        </p>

        {/* Complete letter layout */}

        <div>
          {letterBlocks.map((block, index) => (
            <p
              key={index}
              ref={(element) => {
                blockRefs.current[index] = element;
              }}
              style={{
                clipPath: "inset(0 100% 0 0)",
              }}
              className={block.className}
            >
              {block.text}
            </p>
          ))}
        </div>

        {/* Moving vintage pen */}

        <div
          ref={penRef}
          aria-hidden="true"
          className="absolute top-0 left-0 z-20 pointer-events-none"
          style={{
            visibility: "hidden",
            transition: reduceMotion
              ? "none"
              : "transform 45ms linear",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: -26,
              transform: "rotate(-48deg)",
              transformOrigin: "0px 26px",
            }}
          >
            <FountainPen />
          </div>
        </div>

        {/* Wax seal */}

        {isComplete && (
          <motion.div
            initial={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.5,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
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
        )}

      </article>

      {/* Writing progress */}

      {!isComplete && (
        <div className="w-full max-w-xl mt-8">

          <div
            role="progressbar"
            aria-label="Letter writing progress"
            aria-valuemin={0}
            aria-valuemax={totalCharacters}
            aria-valuenow={visibleCount}
            className="h-px w-full bg-accent/10 rounded-full overflow-hidden"
          >
            <div
              className="h-full bg-accent transition-all duration-100"
              style={{
                width: `${
                  (visibleCount / totalCharacters) *
                  100
                }%`,
              }}
            />
          </div>

          <p className="font-handwriting text-lg text-muted/50 text-center mt-4">
            Some feelings take time to write...
          </p>

        </div>
      )}

      {/* Replay writing */}

      {isComplete && !reduceMotion && (
        <motion.button
          type="button"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={replayWriting}
          className="flex items-center gap-2 mt-12 text-xs text-accent/60 hover:text-accent cursor-pointer"
        >
          <RotateCcw size={14} />
          Read it again
        </motion.button>
      )}

      {/* Navigation */}

      <div className="w-full max-w-xl flex items-center justify-between gap-4 mt-12">

        <motion.button
          type="button"
          whileTap={{ scale: 0.95 }}
          onClick={onPrevious}
          className="flex items-center gap-2 text-sm text-muted/70 cursor-pointer"
        >
          <ArrowLeft size={17} />
          Previous
        </motion.button>

        {isComplete ? (
          <Link
            href="/proposal"
            onClick={() => {
              try {
                playSound("transition", 0.35);
              } catch {
                // A sound error must not block navigation.
              }
            }}
            className="relative z-30 pointer-events-auto touch-manipulation flex items-center gap-3 bg-primary border border-accent/30 rounded-xl px-5 py-3 text-sm cursor-pointer active:scale-[0.97] transition-transform"
          >
            For your ears
            <ArrowRight size={17} />
          </Link>
        ) : (
          <button
            type="button"
            disabled
            className="flex items-center gap-3 bg-primary border border-accent/30 rounded-xl px-5 py-3 text-sm opacity-30 cursor-not-allowed"
          >
            For your ears
            <ArrowRight size={17} />
          </button>
        )}

      </div>

      {/* Footer */}

      <p className="font-handwriting text-xl text-muted/40 text-center mt-10">
        Some feelings deserve to be written down. ♡
      </p>

    </motion.section>
  );
};

export default Confession;