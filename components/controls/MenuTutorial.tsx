"use client";

import {
  useEffect,
  useState,
  type RefObject,
} from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import { X, Sparkles } from "lucide-react";

interface MenuTutorialProps {
  visible: boolean;
  onDismiss: () => void;
  menuRef: RefObject<HTMLDivElement | null>;
}

interface MenuPosition {
  top: number;
  right: number;
  width: number;
  height: number;
}

export default function MenuTutorial({
  visible,
  onDismiss,
  menuRef,
}: MenuTutorialProps) {
  const reduceMotion = useReducedMotion();

  const [isReady, setIsReady] = useState(false);

  const [position, setPosition] =
    useState<MenuPosition | null>(null);

  /* =====================================
     FIRST-TIME TUTORIAL DELAY
  ===================================== */

  useEffect(() => {
    if (!visible) return;

    const timer = window.setTimeout(() => {
      setIsReady(true);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [visible]);

  /* =====================================
     LOCATE THE HAMBURGER MENU
  ===================================== */

  useEffect(() => {
    if (!visible) return;

    const updatePosition = () => {
      const menuButton =
        menuRef.current?.querySelector("button");

      if (!menuButton) return;

      const rect =
        menuButton.getBoundingClientRect();

      setPosition({
        top: rect.top,
        right: window.innerWidth - rect.right,
        width: rect.width,
        height: rect.height,
      });
    };

    updatePosition();

    window.addEventListener(
      "resize",
      updatePosition
    );

    window.addEventListener(
      "scroll",
      updatePosition,
      { passive: true }
    );

    window.visualViewport?.addEventListener(
      "resize",
      updatePosition
    );

    const observer = new ResizeObserver(
      updatePosition
    );

    const button =
      menuRef.current?.querySelector("button");

    if (button) {
      observer.observe(button);
    }

    return () => {
      observer.disconnect();

      window.removeEventListener(
        "resize",
        updatePosition
      );

      window.removeEventListener(
        "scroll",
        updatePosition
      );

      window.visualViewport?.removeEventListener(
        "resize",
        updatePosition
      );
    };
  }, [visible, menuRef]);

  const shouldShow =
    visible && isReady && position !== null;

  return (
    <AnimatePresence>
      {shouldShow && position && (
        <motion.div
          key="menu-tutorial"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          className="fixed inset-0 z-[80] pointer-events-none"
        >
          {/* =====================================
              MENU HIGHLIGHT RING
          ===================================== */}

          <div
            className="absolute"
            style={{
              top: position.top - 5,
              right: position.right - 5,
              width: position.width + 10,
              height: position.height + 10,
            }}
          >
            {/* Main golden border */}

            <motion.div
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: [0.5, 1, 0.5],
                    }
              }
              transition={{
                duration: 1.8,
                repeat: reduceMotion
                  ? 0
                  : Infinity,
                ease: "easeInOut",
              }}
              className="absolute inset-0 rounded-full border border-accent"
            />

            {/* Expanding pulse */}

            {!reduceMotion && (
              <motion.div
                animate={{
                  scale: [1, 1.45, 1.65],
                  opacity: [0.7, 0.3, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                className="absolute inset-0 rounded-full border border-accent/70"
              />
            )}
          </div>

          {/* =====================================
              TUTORIAL ARROW AND MESSAGE
          ===================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 12,
              scale: reduceMotion ? 1 : 0.9,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: reduceMotion ? 0 : 8,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute flex flex-col items-end"
            style={{
              top:
                position.top +
                position.height +
                10,
              right: Math.max(
                12,
                position.right
              ),
            }}
          >
            {/* Animated curved arrow */}

            <motion.div
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -7, 0],
                      rotate: [0, -3, 0],
                    }
              }
              transition={{
                duration: 1.5,
                repeat: reduceMotion
                  ? 0
                  : Infinity,
                ease: "easeInOut",
              }}
              className="w-[85px] h-[60px] mr-1"
            >
              <svg
                viewBox="0 0 90 65"
                fill="none"
                className="w-full h-full overflow-visible"
                aria-hidden="true"
              >
                {/* Curved arrow body */}

                <motion.path
                  d="M8 58 C48 63 78 43 70 8"
                  stroke="#d8b486"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={{
                    pathLength: reduceMotion
                      ? 1
                      : 0,
                  }}
                  animate={{
                    pathLength: 1,
                  }}
                  transition={{
                    duration: reduceMotion
                      ? 0
                      : 0.8,
                  }}
                />

                {/* Arrow head */}

                <motion.path
                  d="M56 21 L70 6 L83 19"
                  stroke="#d8b486"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{
                    opacity: reduceMotion
                      ? 1
                      : 0,
                  }}
                  animate={{ opacity: 1 }}
                  transition={{
                    delay: reduceMotion
                      ? 0
                      : 0.6,
                  }}
                />
              </svg>
            </motion.div>

            {/* =====================================
                VINTAGE TUTORIAL CARD
            ===================================== */}

            <motion.div
              initial={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.9,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                delay: reduceMotion ? 0 : 0.3,
                duration: 0.4,
              }}
              className="relative pointer-events-auto w-[205px] sm:w-[240px] rounded-2xl bg-[#f5e6d0] border border-[#d8b486] shadow-2xl px-4 py-4"
            >
              {/* Decorative inner border */}

              <div className="absolute inset-[5px] rounded-xl border border-[#9d7755]/15 pointer-events-none" />

              {/* Dismiss button */}

              <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss menu tutorial"
                className="absolute top-3 right-3 text-[#97725d] hover:text-[#722f37] cursor-pointer"
              >
                <X size={15} />
              </button>

              {/* Heading */}

              <div className="flex items-center gap-2">
                <Sparkles
                  size={15}
                  className="text-[#a62d46]"
                />

                <h2 className="font-handwriting text-2xl text-[#722f37]">
                  Psst... Taanu!
                </h2>
              </div>

              {/* Tutorial description */}

              <p className="font-body text-[11px] leading-relaxed text-[#56363c] mt-2">
                Tap the menu up there to customise
                your little December experience. ♡
              </p>

              {/* Feature hints */}

              <div className="flex flex-wrap items-center gap-1.5 mt-3">
                {[
                  "❄️ Snow",
                  "🎵 Music",
                  "🔊 Sound",
                ].map((item) => (
                  <span
                    key={item}
                    className="text-[9px] bg-[#722f37]/5 border border-[#722f37]/10 text-[#722f37] px-2 py-1 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {/* Skip tutorial */}

              <button
                type="button"
                onClick={onDismiss}
                className="block ml-auto mt-3 text-[10px] text-[#97725d] hover:text-[#722f37] cursor-pointer"
              >
                I got it ♡
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}