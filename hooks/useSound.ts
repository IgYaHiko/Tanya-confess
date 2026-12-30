"use client";

import { useCallback, useRef, useEffect } from "react";

const soundPaths = {
  click: "/audio/effects/click.mp3",
  envelope: "/audio/effects/envelope.mp3",
  toggle: "/audio/effects/toggle.mp3",
  transition: "/audio/effects/transition.mp3",
  select: "/audio/effects/select.mp3",
  celebration: "/audio/effects/celebration.mp3",
};

export type SoundType = keyof typeof soundPaths;

const useSound = (enabled: boolean = true) => {
  const audioCache = useRef<
    Partial<Record<SoundType, HTMLAudioElement>>
  >({});

  useEffect(() => {
    const cache = audioCache.current;

    Object.entries(soundPaths).forEach(([name, path]) => {
      const audio = new Audio(path);

      audio.preload = "auto";
      audio.volume = 0.35;

      cache[name as SoundType] = audio;
    });

    return () => {
      Object.values(cache).forEach((audio) => {
        audio.pause();
      });

      audioCache.current = {};
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      Object.values(audioCache.current).forEach((audio) => {
        audio.pause();
        audio.currentTime = 0;
      });
    }
  }, [enabled]);

 
const playSound = useCallback(
  (sound: SoundType, volume: number = 0.35) => {
    if (!enabled) return;

    const audio = audioCache.current[sound];
    if (!audio) return;

    audio.currentTime = 0;
    audio.volume = Math.min(1, Math.max(0, volume));

    audio.play().catch((error) => {
      console.warn("Sound playback failed:", error);
    });

    // Limit only select.mp3 to 500ms
    if (sound === "select") {
      setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
      }, 500);
    }
  },
  [enabled]
);


  return { playSound };
};

export default useSound;