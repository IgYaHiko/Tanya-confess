"use client";

import { useEffect, useRef, useState } from "react";

import {
  motion,
  AnimatePresence,
  useDragControls,
  useMotionValue,
} from "motion/react";

import {
  ChevronDown,
  GripVertical,
} from "lucide-react";

import Image from "next/image";
import { playlist } from "@/data/playlist";
import useLocalStorage from "@/hooks/useLocalStorage";

interface MusicPlayerProps {
  enabled: boolean;
  isExpanded: boolean;
  onToggleExpanded: () => void;
}

const MusicPlayer = ({
  enabled,
  isExpanded,
  onToggleExpanded,
}: MusicPlayerProps) => {
  const constraintsRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLElement>(null);

  const dragControls = useDragControls();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const [showHint, setShowHint] = useState(false);

  // Persistent card position

  const [position, setPosition, positionLoaded] =
    useLocalStorage("december-music-position", {
      x: 0,
      y: 0,
    });

  // Restore saved position

  useEffect(() => {
    if (!positionLoaded) return;

    x.set(position.x);
    y.set(position.y);
  }, [positionLoaded, position.x, position.y, x, y]);

  // Check tutorial completion

  useEffect(() => {
    try {
      const completed = localStorage.getItem(
        "music-drag-tutorial"
      );

      setShowHint(completed !== "true");
    } catch {
      setShowHint(true);
    }
  }, []);

  // Save card position

  const savePosition = () => {
    setPosition({
      x: x.get(),
      y: y.get(),
    });
  };

  // Dismiss the tutorial

  const completeTutorial = () => {
    setShowHint(false);

    try {
      localStorage.setItem(
        "music-drag-tutorial",
        "true"
      );
    } catch {
      // LocalStorage may be unavailable
    }
  };

  // Keep card inside viewport

  useEffect(() => {
    if (!enabled || !positionLoaded) return;

    const card = cardRef.current;
    const container = constraintsRef.current;

    if (!card || !container) return;

    const keepInside = () => {
      const rect = card.getBoundingClientRect();
      const bounds = container.getBoundingClientRect();

      const minX =
        x.get() + bounds.left - rect.left;

      const maxX =
        x.get() + bounds.right - rect.right;

      const minY =
        y.get() + bounds.top - rect.top;

      const maxY =
        y.get() + bounds.bottom - rect.bottom;

      x.set(
        Math.max(minX, Math.min(x.get(), maxX))
      );

      y.set(
        Math.max(minY, Math.min(y.get(), maxY))
      );
    };

    const frame = requestAnimationFrame(keepInside);

    const observer = new ResizeObserver(keepInside);

    observer.observe(card);
    observer.observe(container);

    window.addEventListener("resize", keepInside);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();

      window.removeEventListener(
        "resize",
        keepInside
      );
    };
  }, [enabled, positionLoaded, x, y]);

  return (
    <div
      ref={constraintsRef}
      className="fixed inset-2 z-40 pointer-events-none"
    >
      <AnimatePresence>
        {enabled && positionLoaded && (
          <motion.aside
            ref={cardRef}
            drag
            dragControls={dragControls}
            dragListener={false}
            dragConstraints={constraintsRef}
            dragMomentum={false}
            dragElastic={0}
            style={{
              x,
              y,
              touchAction: "auto",
            }}
            onDragEnd={(_, info) => {
              savePosition();

              if (
                Math.hypot(
                  info.offset.x,
                  info.offset.y
                ) > 8
              ) {
                completeTutorial();
              }
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className={`absolute top-14 left-3 pointer-events-auto ${
              isExpanded
                ? "w-[340px] max-w-[calc(100vw-32px)]"
                : "w-[110px] md:w-[290px]"
            }`}
          >
            {/* Glass container */}

            <div className="music-glass w-full min-w-0 overflow-hidden pointer-events-auto touch-auto">

              {/* Player header */}

              <div
                className={`flex items-center ${
                  isExpanded
                    ? "gap-2 p-3"
                    : "gap-1 p-2 md:gap-2 md:p-3"
                }`}
              >
                {/* Drag handle */}
                {/* Only this button captures drag gestures */}

                <button
                  type="button"
                  aria-label="Drag music player"
                  onPointerDown={(event) => {
                    event.stopPropagation();
                    dragControls.start(event);
                  }}
                  onKeyDown={(event) => {
                    const directions: Record<
                      string,
                      [number, number]
                    > = {
                      ArrowLeft: [-20, 0],
                      ArrowRight: [20, 0],
                      ArrowUp: [0, -20],
                      ArrowDown: [0, 20],
                    };

                    const direction =
                      directions[event.key];

                    if (!direction) return;

                    event.preventDefault();

                    const card = cardRef.current;
                    const container =
                      constraintsRef.current;

                    if (!card || !container) return;

                    const rect =
                      card.getBoundingClientRect();

                    const bounds =
                      container.getBoundingClientRect();

                    const dx = Math.max(
                      bounds.left - rect.left,
                      Math.min(
                        direction[0],
                        bounds.right - rect.right
                      )
                    );

                    const dy = Math.max(
                      bounds.top - rect.top,
                      Math.min(
                        direction[1],
                        bounds.bottom - rect.bottom
                      )
                    );

                    x.set(x.get() + dx);
                    y.set(y.get() + dy);

                    savePosition();
                    completeTutorial();
                  }}
                  className="shrink-0 touch-none cursor-grab active:cursor-grabbing text-white/40 hover:text-white"
                >
                  <GripVertical
                    size={19}
                    strokeWidth={1.8}
                  />
                </button>

                {/* Expand / collapse button */}

                <button
                  type="button"
                  onClick={onToggleExpanded}
                  aria-expanded={isExpanded}
                  aria-label={
                    isExpanded
                      ? "Collapse music player"
                      : "Expand music player"
                  }
                  className={`flex items-center min-w-0 flex-1 cursor-pointer text-left touch-manipulation ${
                    isExpanded
                      ? "gap-3"
                      : "gap-1 md:gap-3"
                  }`}
                >
                  {/* Taanu's photo */}

                  <div
                    className={`relative shrink-0 overflow-hidden border border-white/20 ${
                      isExpanded
                        ? "w-12 h-12 rounded-xl"
                        : "w-9 h-9 rounded-full md:w-12 md:h-12 md:rounded-xl"
                    }`}
                  >
                    <Image
                      src="/image/taanu.jpg"
                      alt="Taanu"
                      fill
                      sizes="48px"
                      className="object-cover object-center"
                      draggable={false}
                      unoptimized
                    />
                  </div>

                  {/* Playlist information */}
                  {/* Hidden when collapsed on mobile */}

                  <div
                    className={`flex-1 min-w-0 ${
                      isExpanded
                        ? "block"
                        : "hidden md:block"
                    }`}
                  >
                    <h3 className="text-sm font-medium text-white truncate">
                      Made for you Taanuuu ❤️
                    </h3>

                    <p className="text-[10px] text-white/50 truncate mt-1">
                      Apple Music · Our soundtrack
                    </p>
                  </div>

                  {/* Expand arrow */}

                  <motion.div
                    animate={{
                      rotate: isExpanded ? 180 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="shrink-0 ml-auto"
                  >
                    <ChevronDown
                      size={17}
                      className="text-white/60"
                    />
                  </motion.div>

                </button>
              </div>

              {/* Apple Music playlist */}

              <motion.div
                initial={false}
                animate={{
                  height: isExpanded ? "auto" : 0,
                  opacity: isExpanded ? 1 : 0,
                }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="overflow-hidden touch-auto"
                style={{
                  pointerEvents: isExpanded
                    ? "auto"
                    : "none",
                  visibility: isExpanded
                    ? "visible"
                    : "hidden",
                }}
                inert={!isExpanded}
              >
                <div className="p-2 pt-0">
                  <div
                    className="relative rounded-2xl overflow-hidden bg-black/20 touch-auto"
                    style={{
                      pointerEvents: isExpanded
                        ? "auto"
                        : "none",
                    }}
                  >
                    <iframe
                      title={playlist.title}
                      src={`${playlist.embedUrl}?theme=dark`}
                      allow="autoplay *; encrypted-media *;"
                      frameBorder={0}
                      sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                      tabIndex={isExpanded ? 0 : -1}
                      className="relative block w-full border-none touch-auto h-[min(340px,55dvh)] md:h-[min(400px,calc(100dvh-100px))]"
                      style={{
                        pointerEvents: isExpanded
                          ? "auto"
                          : "none",
                        touchAction: "auto",
                      }}
                    />

                  </div>
                </div>
              </motion.div>

            </div>

            {/* First-time dragging tutorial */}

            <AnimatePresence>
              {showHint && !isExpanded && (
                <motion.div
                  initial={{
                    opacity: 0,
                    y: -5,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                  }}
                  transition={{
                    duration: 0.5,
                  }}
                  className="absolute top-full left-0 mt-2 pointer-events-none"
                >
                  <motion.div
                    animate={{
                      y: [0, 8, 0],
                    }}
                    transition={{
                      duration: 1.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="flex flex-col"
                  >
                    {/* Animated curved arrow */}

                    <svg
                      width="65"
                      height="48"
                      viewBox="0 0 65 48"
                      fill="none"
                    >
                      <path
                        d="M60 43 Q8 40 19 5"
                        stroke="#E7B5B8"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />

                      <path
                        d="M9 15 L19 5 L29 15"
                        stroke="#E7B5B8"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    <p className="font-handwriting text-lg md:text-xl text-muted whitespace-nowrap ml-4">
                      Drag me anywhere ♡
                    </p>

                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MusicPlayer;