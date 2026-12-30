"use client";

import {
  useEffect,
  useRef,
  useState,
  type RefObject,
} from "react";

import { Radio } from "lucide-react";

const STORAGE_KEY = "december-audio-sharing";
const SESSION_KEY = "december-audio-session";

interface AudioProgressSharingProps {
  audioRef: RefObject<HTMLAudioElement | null>;
}

export default function AudioProgressSharing({
  audioRef,
}: AudioProgressSharingProps) {
  const [enabled, setEnabled] = useState(true);
  const [isLoaded, setIsLoaded] = useState(false);

  const sessionId = useRef<string | null>(null);
  const enabledRef = useRef(false);

  /* Restore previously selected preference */

  useEffect(() => {
    try {
      const savedPreference =
        localStorage.getItem(STORAGE_KEY) === "true";

      const savedSession =
        localStorage.getItem(SESSION_KEY);

      if (savedPreference) {
        sessionId.current =
          savedSession || crypto.randomUUID();

        enabledRef.current = true;
        setEnabled(true);

        localStorage.setItem(
          SESSION_KEY,
          sessionId.current
        );
      }
    } catch {
      enabledRef.current = false;
      setEnabled(false);
    }

    setIsLoaded(true);
  }, []);

  /* Change and remember preference */

  const handleToggle = () => {
    const next = !enabledRef.current;

    if (next && !sessionId.current) {
      sessionId.current = crypto.randomUUID();
    }

    enabledRef.current = next;
    setEnabled(next);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        String(next)
      );

      if (sessionId.current) {
        localStorage.setItem(
          SESSION_KEY,
          sessionId.current
        );
      }
    } catch {
      // Continue without persistent storage.
    }
  };

  /* Firebase progress sharing */

  useEffect(() => {
    if (!isLoaded || !enabled) return;

    const audio = audioRef.current;

    if (!audio) return;

    const controller = new AbortController();

    let sending = false;
    let pending = false;

    const shareProgress = async () => {
      if (
        controller.signal.aborted ||
        !enabledRef.current ||
        !sessionId.current ||
        !Number.isFinite(audio.duration) ||
        audio.duration <= 0
      ) {
        return;
      }

      if (sending) {
        pending = true;
        return;
      }

      sending = true;

      const status = audio.ended
        ? "completed"
        : audio.paused
          ? "paused"
          : "playing";

      try {
        const response = await fetch("/api/audio", {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          signal: controller.signal,

          body: JSON.stringify({
            sessionId: sessionId.current,
            shareProgress: true,
            currentTime: audio.currentTime,
            duration: audio.duration,
            status,
          }),
        });

        if (!response.ok) {
          console.warn(
            "Audio sharing failed:",
            response.status
          );
        }
      } catch {
        // Network errors do not interrupt playback.
      } finally {
        sending = false;

        if (pending) {
          pending = false;

          if (
            enabledRef.current &&
            !controller.signal.aborted
          ) {
            void shareProgress();
          }
        }
      }
    };

    const handleEvent = () => {
      void shareProgress();
    };

    const events = [
      "play",
      "pause",
      "ended",
      "seeked",
      "loadedmetadata",
    ];

    events.forEach((event) => {
      audio.addEventListener(event, handleEvent);
    });

    const interval = window.setInterval(() => {
      if (!audio.paused && !audio.ended) {
        void shareProgress();
      }
    }, 20000);

    void shareProgress();

    return () => {
      controller.abort();

      window.clearInterval(interval);

      events.forEach((event) => {
        audio.removeEventListener(
          event,
          handleEvent
        );
      });
    };
  }, [enabled, isLoaded, audioRef]);

  /* Compact sharing control */

  return (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={handleToggle}
      disabled={!isLoaded}
      className="w-full flex items-center justify-between gap-3 py-1 cursor-pointer disabled:opacity-50"
    >
      <div className="flex items-center gap-2">

        <Radio
          size={13}
          className={
            enabled
              ? "text-accent"
              : "text-muted/60"
          }
        />

        <span className="text-[11px] text-muted">
          Share playback progress with Subhro
        </span>

      </div>

      <div
        className={`relative w-8 h-[18px] shrink-0 rounded-full transition-colors duration-300 ${
          enabled
            ? "bg-primary"
            : "bg-white/15"
        }`}
      >
        <div
          className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-foreground transition-transform duration-300 ${
            enabled
              ? "translate-x-3.5"
              : "translate-x-0"
          }`}
        />
      </div>
    </button>
  );
}