"use client";

import {
  useRef,
  useState,
  useEffect,
} from "react";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  Play,
  Pause,
  Heart,
  Headphones,
  ChevronDown,
  RotateCcw,
  RotateCw,
  ArrowLeft,
  ArrowRight,
  LoaderCircle,
  Volume2,
} from "lucide-react";

import { voiceNote } from "@/data/voice-note";

import AudioProgressSharing from "@/components/controls/AudioProgressSharing";

interface ProposalProps {
  onContinue: () => void;
  onPrevious: () => void;
}

const STORAGE_KEY = "december-voice-progress-v1";

const DEFAULT_GAIN = 2;

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds)) return "0:00";

  const minutes = Math.floor(seconds / 60);
  const remaining = Math.floor(seconds % 60);

  return `${minutes}:${String(remaining).padStart(2, "0")}`;
};

/* =====================================
   ANIMATED WAVEFORM
===================================== */

const Waveform = ({
  progress = 0,
  playing = false,
  compact = false,
}: {
  progress?: number;
  playing?: boolean;
  compact?: boolean;
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-[3px] w-full overflow-hidden ${
        compact ? "h-8" : "h-16"
      }`}
    >
      {Array.from({ length: 45 }).map((_, index) => {
        const height =
          5 +
          Math.abs(
            Math.sin(index * 1.7) *
              Math.cos(index * 0.23)
          ) *
            (compact ? 24 : 46);

        return (
          <motion.span
            key={index}
            animate={
              playing && !reduceMotion
                ? {
                    scaleY: [1, 0.45, 1.15, 1],
                  }
                : {
                    scaleY: 1,
                  }
            }
            transition={{
              duration: 0.9 + (index % 5) * 0.15,
              repeat:
                playing && !reduceMotion
                  ? Infinity
                  : 0,
              delay: index * 0.025,
            }}
            style={{
              height,
              opacity:
                index / 45 <= progress
                  ? 1
                  : 0.35,
            }}
            className="w-[3px] shrink-0 rounded-full bg-muted"
          />
        );
      })}
    </div>
  );
};

/* =====================================
   RESPONSIVE ALBUM ARTWORK
===================================== */

const AlbumArtwork = () => {
  return (
    <div
      className="relative aspect-square shrink-0 overflow-hidden rounded-2xl border border-accent/20 shadow-2xl bg-[radial-gradient(ellipse_at_top,#985064,#541525_55%,#210d15)]"
      style={{
        width: "min(100cqw, 100cqh, 340px)",
      }}
    >
      {/* Decorative border */}

      <div className="absolute inset-[5%] border border-accent/25 rounded-sm pointer-events-none" />

      {/* Snow particles */}

      {Array.from({ length: 35 }).map((_, index) => (
        <span
          key={index}
          style={{
            left: `${(index * 37.5) % 100}%`,
            top: `${(index * 71.3) % 100}%`,
            opacity: 0.15 + (index % 4) * 0.1,
            width: 2 + (index % 3),
            height: 2 + (index % 3),
          }}
          className="absolute bg-white rounded-full pointer-events-none"
        />
      ))}

      {/* Album content */}

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-[5%]">

        <Heart
          strokeWidth={0.8}
          className="w-[16%] h-auto text-muted"
        />

        <h2 className="font-handwriting text-[clamp(1.8rem,5dvh,3rem)] text-foreground">
          Dear {voiceNote.recipient},
        </h2>

        <p className="text-[8px] md:text-[10px] tracking-[0.35em] text-accent">
          {voiceNote.date.toUpperCase()}
        </p>

        <p className="font-handwriting text-base md:text-xl text-muted/70">
          With love, {voiceNote.sender}
        </p>

      </div>
    </div>
  );
};

/* =====================================
   MAIN PROPOSAL SCREEN
===================================== */

const Proposal = ({
  onContinue,
  onPrevious,
}: ProposalProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  /* =====================================
     WEB AUDIO API REFERENCES
  ===================================== */

  const audioContextRef =
    useRef<AudioContext | null>(null);

  const sourceRef =
    useRef<MediaElementAudioSourceNode | null>(null);

  const gainNodeRef =
    useRef<GainNode | null>(null);

  const compressorRef =
    useRef<DynamicsCompressorNode | null>(null);

  /* =====================================
     PERSISTENCE REFERENCES
  ===================================== */

  const restoredRef = useRef(false);

  const lastSavedAt = useRef(0);

  const reduceMotion = useReducedMotion();

  /* =====================================
     PLAYER STATE
  ===================================== */

  const [isExpanded, setIsExpanded] =
    useState(false);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [isBuffering, setIsBuffering] =
    useState(false);

  const [isFinished, setIsFinished] =
    useState(false);

  const [currentTime, setCurrentTime] =
    useState(0);

  const [duration, setDuration] =
    useState(0);

  const [playbackRate, setPlaybackRate] =
    useState(1);

  const [volumeGain, setVolumeGain] =
    useState(DEFAULT_GAIN);

  const [boostAvailable, setBoostAvailable] =
    useState(true);

  const [showVolume, setShowVolume] =
    useState(false);

  const [error, setError] = useState("");

  const progress =
    duration > 0
      ? Math.min(1, currentTime / duration)
      : 0;

  /* =====================================
     AUDIO AMPLIFICATION
  ===================================== */

  const initializeAudioBoost = () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      if (!audioContextRef.current) {
        const AudioContextClass =
          window.AudioContext ||
          (
            window as typeof window & {
              webkitAudioContext?: typeof AudioContext;
            }
          ).webkitAudioContext;

        if (!AudioContextClass) {
          setBoostAvailable(false);
          return;
        }

        const context = new AudioContextClass();

        const gain = context.createGain();

        const compressor =
          context.createDynamicsCompressor();

        gain.gain.value = volumeGain;

        compressor.threshold.value = -12;
        compressor.knee.value = 12;
        compressor.ratio.value = 6;
        compressor.attack.value = 0.003;
        compressor.release.value = 0.25;

        const source =
          context.createMediaElementSource(audio);

        /* Audio signal chain */

        source.connect(gain);

        gain.connect(compressor);

        compressor.connect(context.destination);

        audioContextRef.current = context;

        sourceRef.current = source;

        gainNodeRef.current = gain;

        compressorRef.current = compressor;

        audio.volume = 1;
      }

      const context = audioContextRef.current;

      if (context?.state === "suspended") {
        void context.resume().catch(() => {
          setError(
            "Tap play again to enable audio."
          );
        });
      }
    } catch {
      setBoostAvailable(false);

      audio.volume = 1;
    }
  };

  /* =====================================
     VOLUME AMPLIFICATION
  ===================================== */

  const changeVolume = (value: number) => {
    setVolumeGain(value);

    const context = audioContextRef.current;

    const gain = gainNodeRef.current;

    if (context && gain) {
      gain.gain.setTargetAtTime(
        value,
        context.currentTime,
        0.05
      );
    }
  };

  /* =====================================
     PERSISTENT PLAYBACK PROGRESS
  ===================================== */

  const saveProgress = (
    audio: HTMLAudioElement,
    force = false
  ) => {
    if (!restoredRef.current) return;

    const now = Date.now();

    if (
      !force &&
      now - lastSavedAt.current < 3000
    ) {
      return;
    }

    try {
      localStorage.setItem(
        STORAGE_KEY,
        String(
          audio.ended ? 0 : audio.currentTime
        )
      );

      lastSavedAt.current = now;
    } catch {
      // Storage unavailable
    }
  };

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (Number.isFinite(audio.duration)) {
      setDuration(audio.duration);
    }

    if (!restoredRef.current) {
      try {
        const savedTime = Number(
          localStorage.getItem(STORAGE_KEY)
        );

        if (
          Number.isFinite(savedTime) &&
          savedTime > 0 &&
          savedTime < audio.duration - 1
        ) {
          audio.currentTime = savedTime;

          setCurrentTime(savedTime);
        }
      } catch {
        // Start from the beginning
      }

      restoredRef.current = true;
    }

    audio.playbackRate = playbackRate;
  };

  /* =====================================
     CLEANUP AND LOCAL PERSISTENCE
  ===================================== */

  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    const persistPosition = () => {
      if (!restoredRef.current) return;

      try {
        localStorage.setItem(
          STORAGE_KEY,
          String(
            audio.ended ? 0 : audio.currentTime
          )
        );
      } catch {
        // Storage unavailable
      }
    };

    window.addEventListener(
      "pagehide",
      persistPosition
    );

    return () => {
      persistPosition();

      audio.pause();

      sourceRef.current?.disconnect();

      gainNodeRef.current?.disconnect();

      compressorRef.current?.disconnect();

      if (
        audioContextRef.current &&
        audioContextRef.current.state !== "closed"
      ) {
        void audioContextRef.current
          .close()
          .catch(() => {});
      }

      window.removeEventListener(
        "pagehide",
        persistPosition
      );
    };
  }, []);

  /* =====================================
     PLAYBACK CONTROLS
  ===================================== */

  const playAudio = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    setError("");

    initializeAudioBoost();

    if (audio.error) {
      restoredRef.current = false;

      audio.load();
    }

    if (audio.ended) {
      audio.currentTime = 0;
    }

    setIsFinished(false);

    setIsBuffering(true);

    try {
      await audio.play();
    } catch (err) {
      setIsPlaying(false);

      setIsBuffering(false);

      if (
        err instanceof DOMException &&
        err.name === "AbortError"
      ) {
        return;
      }

      setError(
        "Couldn't play the voice note. Please try again."
      );
    }
  };

  const handleOpenPlayer = () => {
    setIsExpanded(true);

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });

    void playAudio();
  };

  const togglePlayback = () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (audio.paused) {
      void playAudio();
    } else {
      audio.pause();
    }
  };

  const handleCollapse = () => {
    audioRef.current?.pause();

    setShowVolume(false);

    setIsExpanded(false);
  };

  /* =====================================
     AUDIO SEEKING
  ===================================== */

  const seekTo = (time: number) => {
    const audio = audioRef.current;

    if (
      !audio ||
      !Number.isFinite(audio.duration)
    ) {
      return;
    }

    const nextTime = Math.max(
      0,
      Math.min(time, audio.duration)
    );

    audio.currentTime = nextTime;

    setCurrentTime(nextTime);

    setIsFinished(false);

    saveProgress(audio, true);
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;

    if (!audio) return;

    seekTo(audio.currentTime + seconds);
  };

  /* =====================================
     PLAYBACK SPEED
  ===================================== */

  const changeSpeed = () => {
    const rates = [0.75, 1, 1.25, 1.5, 2];

    const index = rates.indexOf(playbackRate);

    const nextRate =
      rates[(index + 1) % rates.length];

    setPlaybackRate(nextRate);

    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  /* =====================================
     AUDIO EVENTS
  ===================================== */

  const handleTimeUpdate = () => {
    const audio = audioRef.current;

    if (!audio) return;

    setCurrentTime(audio.currentTime);

    saveProgress(audio);
  };

  const handleEnded = () => {
    setIsPlaying(false);

    setIsBuffering(false);

    setIsFinished(true);

    try {
      localStorage.setItem(STORAGE_KEY, "0");
    } catch {
      // Storage unavailable
    }
  };

  /* =====================================
     NAVIGATION
  ===================================== */

  const handleContinue = () => {
    audioRef.current?.pause();

    onContinue();
  };

  const handlePrevious = () => {
    audioRef.current?.pause();

    onPrevious();
  };

  /* =====================================
     PLAYER INTERFACE
  ===================================== */

  return (
    <section
      className={`relative z-10 w-full flex flex-col items-center px-5 ${
        isExpanded
          ? "h-dvh pt-[clamp(60px,9dvh,90px)] pb-4 overflow-y-auto"
          : "min-h-dvh justify-center pt-28 pb-12"
      }`}
    >

      {/* Persistent audio element */}

      <audio
        ref={audioRef}
        src={voiceNote.src}
        preload="metadata"
        onLoadedMetadata={handleLoadedMetadata}
        onDurationChange={() => {
          const audio = audioRef.current;

          if (
            audio &&
            Number.isFinite(audio.duration)
          ) {
            setDuration(audio.duration);
          }
        }}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPlaying={() => {
          setIsPlaying(true);

          setIsBuffering(false);

          setError("");
        }}
        onWaiting={() => {
          if (!audioRef.current?.paused) {
            setIsBuffering(true);
          }
        }}
        onCanPlay={() => setIsBuffering(false)}
        onPause={() => {
          setIsPlaying(false);

          setIsBuffering(false);

          if (audioRef.current) {
            saveProgress(
              audioRef.current,
              true
            );
          }
        }}
        onEnded={handleEnded}
        onError={() => {
          setIsBuffering(false);

          setIsPlaying(false);

          setError(
            "The voice note couldn't be loaded."
          );
        }}
      />

      <div
        className={`w-full max-w-sm md:max-w-md ${
          isExpanded
            ? "flex-1 min-h-[540px]"
            : ""
        }`}
      >

        <AnimatePresence
          mode="wait"
          initial={false}
        >

          {/* =====================================
              INITIAL VOICE NOTE CARD
          ===================================== */}

          {!isExpanded ? (
            <motion.div
              key="voice-card"
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: reduceMotion ? 1 : 0.96,
              }}
              transition={{
                duration: 0.3,
              }}
              className="text-center"
            >

              <p className="text-accent text-[10px] tracking-[0.4em]">
                THE FINAL CHAPTER
              </p>

              <h1 className="font-heading text-4xl md:text-5xl mt-5">
                {voiceNote.introduction}
              </h1>

              <p className="font-handwriting text-2xl text-muted/80 mt-3">
                {voiceNote.description}
              </p>

              <motion.button
                type="button"
                onClick={handleOpenPlayer}
                whileHover={{
                  scale: reduceMotion ? 1 : 1.02,
                }}
                whileTap={{
                  scale: reduceMotion ? 1 : 0.98,
                }}
                className="w-full mt-8 p-6 rounded-3xl border border-accent/20 bg-white/5 backdrop-blur-xl shadow-2xl cursor-pointer"
              >

                <div className="relative py-3">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />

                  <Waveform />
                </div>

                <p className="font-heading text-3xl mt-3">
                  For your ears only.
                </p>

                <p className="text-xs text-muted/60 mt-2">
                  {voiceNote.sender} · A personal voice note
                </p>

                <div className="mx-auto mt-6 w-16 h-16 rounded-full bg-primary border border-accent/30 flex items-center justify-center shadow-xl">

                  <Play
                    size={25}
                    fill="currentColor"
                    className="ml-1"
                  />

                </div>

                <p className="text-xs text-accent mt-4">

                  {currentTime > 0 && !isFinished
                    ? `Resume from ${formatTime(currentTime)}`
                    : duration > 0
                      ? `${formatTime(duration)} · Voice message`
                      : voiceNote.durationHint}

                </p>

              </motion.button>

              <p className="font-handwriting text-xl text-muted/60 mt-6">
                {voiceNote.footer}
              </p>

              <div className="flex items-center justify-between mt-8">

                <button
                  type="button"
                  onClick={handlePrevious}
                  className="flex items-center gap-2 text-sm text-muted/70 cursor-pointer"
                >
                  <ArrowLeft size={17} />

                  Previous
                </button>

                <button
                  type="button"
                  onClick={handleContinue}
                  className="text-xs text-muted/60 cursor-pointer"
                >
                  Continue later
                </button>

              </div>

            </motion.div>
          ) : (

            /* =====================================
               FULL-SCREEN AUDIO PLAYER
            ===================================== */

            <motion.div
              key="audio-player"
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 20,
                scale: reduceMotion ? 1 : 0.97,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : 15,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="w-full h-full grid grid-rows-[auto_minmax(0,1fr)_auto] gap-3"
            >

              {/* Top navigation */}

              <div className="flex items-center justify-between shrink-0">

                <button
                  type="button"
                  onClick={handleCollapse}
                  aria-label="Collapse voice player"
                  className="p-2 rounded-full hover:bg-white/10 cursor-pointer"
                >
                  <ChevronDown size={22} />
                </button>

                <p className="text-[10px] tracking-[0.35em] text-accent">
                  JUST FOR YOU
                </p>

                <Heart
                  size={19}
                  strokeWidth={1.3}
                  className="text-muted mr-2"
                />

              </div>

              {/* Adaptive artwork */}

              <div
                className="min-h-0 w-full flex items-center justify-center"
                style={{
                  containerType: "size",
                }}
              >
                <AlbumArtwork />
              </div>

              {/* Playback controls */}

              <div className="w-full shrink-0 flex flex-col gap-3">

                {/* Track title */}

                <div>

                  <h1 className="font-heading text-2xl md:text-3xl font-semibold leading-tight">
                    {voiceNote.title}
                  </h1>

                  <p className="text-xs md:text-sm text-muted/70 mt-1">
                    {voiceNote.sender} · {voiceNote.album}
                  </p>

                </div>

                {/* Animated waveform */}

                <Waveform
                  compact
                  progress={progress}
                  playing={
                    isPlaying && !isBuffering
                  }
                />

                {/* Playback timeline */}

                <div>

                  <input
                    type="range"
                    min={0}
                    max={duration || 1}
                    step={0.1}
                    value={currentTime}
                    disabled={duration <= 0}
                    onChange={(event) =>
                      seekTo(Number(event.target.value))
                    }
                    aria-label="Voice note playback position"
                    className="block w-full h-1.5 rounded-full appearance-none cursor-pointer accent-foreground"
                    style={{
                      background: `linear-gradient(
                        to right,
                        #f8efe6 ${progress * 100}%,
                        rgba(255,255,255,0.15) ${progress * 100}%
                      )`,
                    }}
                  />

                  <div className="flex items-center justify-between text-[11px] text-muted/60 mt-2 tabular-nums">

                    <span>
                      {formatTime(currentTime)}
                    </span>

                    <span>
                      -{formatTime(
                        Math.max(
                          0,
                          duration - currentTime
                        )
                      )}
                    </span>

                  </div>

                </div>

                {/* Main playback controls */}

                <div className="flex items-center justify-center gap-10 md:gap-14">

                  {/* Rewind 15 seconds */}

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    onClick={() => skip(-15)}
                    disabled={!duration}
                    aria-label="Rewind 15 seconds"
                    className="relative p-2 cursor-pointer disabled:opacity-30"
                  >

                    <RotateCcw
                      size={30}
                      strokeWidth={1.6}
                    />

                    <span className="absolute inset-0 flex items-center justify-center text-[9px] pt-1">
                      15
                    </span>

                  </motion.button>

                  {/* Play and pause */}

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.9 }}
                    onClick={togglePlayback}
                    aria-label={
                      isPlaying
                        ? "Pause voice note"
                        : "Play voice note"
                    }
                    className="w-16 h-16 flex items-center justify-center cursor-pointer"
                  >

                    {isBuffering ? (
                      <LoaderCircle
                        size={34}
                        className="animate-spin"
                      />
                    ) : isPlaying ? (
                      <Pause
                        size={42}
                        fill="currentColor"
                      />
                    ) : (
                      <Play
                        size={42}
                        fill="currentColor"
                        className="ml-1"
                      />
                    )}

                  </motion.button>

                  {/* Forward 15 seconds */}

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.85 }}
                    onClick={() => skip(15)}
                    disabled={!duration}
                    aria-label="Forward 15 seconds"
                    className="relative p-2 cursor-pointer disabled:opacity-30"
                  >

                    <RotateCw
                      size={30}
                      strokeWidth={1.6}
                    />

                    <span className="absolute inset-0 flex items-center justify-center text-[9px] pt-1">
                      15
                    </span>

                  </motion.button>

                </div>

                {/* Secondary controls */}

                <div className="relative flex items-center justify-between">

                  {/* Playback speed */}

                  <button
                    type="button"
                    onClick={changeSpeed}
                    aria-label="Change playback speed"
                    className="border border-white/15 rounded-lg px-3 py-1.5 text-xs cursor-pointer"
                  >
                    {playbackRate}×
                  </button>

                  {/* Listening status */}

                  <div className="flex items-center gap-2 text-[11px] text-muted/60">

                    <Headphones size={14} />

                    {isFinished
                      ? "Thank you for listening ♡"
                      : isPlaying
                        ? "Now playing"
                        : "Voice message"}

                  </div>

                  {/* Volume boost */}

                  <button
                    type="button"
                    onClick={() =>
                      setShowVolume(
                        (previous) => !previous
                      )
                    }
                    disabled={!boostAvailable}
                    aria-label="Adjust volume amplification"
                    aria-expanded={showVolume}
                    className="flex items-center gap-1.5 text-xs text-muted cursor-pointer disabled:opacity-40"
                  >

                    <Volume2 size={17} />

                    {boostAvailable
                      ? `${Math.round(volumeGain * 100)}%`
                      : "100%"}

                  </button>

                  {/* Floating volume controls */}

                  <AnimatePresence>

                    {showVolume && boostAvailable && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          y: 5,
                          scale: 0.95,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          y: 5,
                        }}
                        className="absolute bottom-full right-0 mb-3 z-30 w-56 rounded-2xl border border-accent/20 bg-[#391721] shadow-2xl p-4"
                      >

                        <div className="flex items-center justify-between mb-3">

                          <p className="text-xs text-muted">
                            Voice amplification
                          </p>

                          <span className="text-xs text-accent">
                            {Math.round(volumeGain * 100)}%
                          </span>

                        </div>

                        <input
                          type="range"
                          min={0}
                          max={3}
                          step={0.1}
                          value={volumeGain}
                          onChange={(event) =>
                            changeVolume(
                              Number(event.target.value)
                            )
                          }
                          aria-label="Voice amplification"
                          className="w-full accent-accent cursor-pointer"
                        />

                        <div className="flex justify-between mt-2 text-[10px] text-muted/50">

                          <span>0%</span>

                          <span>300%</span>

                        </div>

                        <button
                          type="button"
                          onClick={() => changeVolume(1)}
                          className="text-[10px] text-accent mt-3 cursor-pointer"
                        >
                          Reset to original volume
                        </button>

                      </motion.div>
                    )}

                  </AnimatePresence>

                </div>

                {/* =====================================
                    FIREBASE PLAYBACK SHARING
                ===================================== */}

                <div className="rounded-xl border border-accent/10 bg-white/[0.03] px-3 py-2">

                  <AudioProgressSharing
                    audioRef={audioRef}
                  />

                </div>

                {/* Playback errors */}

                {error && (
                  <div
                    role="alert"
                    className="text-center text-xs text-muted"
                  >

                    {error}

                    <button
                      type="button"
                      onClick={() => void playAudio()}
                      className="ml-2 underline text-accent cursor-pointer"
                    >
                      Retry
                    </button>

                  </div>
                )}

                {/* Ending navigation */}

                <button
                  type="button"
                  onClick={handleContinue}
                  className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border text-xs cursor-pointer transition-colors ${
                    isFinished
                      ? "bg-primary border-accent/30"
                      : "bg-white/5 border-white/10 text-muted/80"
                  }`}
                >

                  {isFinished
                    ? "One little thing more"
                    : "Continue whenever you're ready"}

                  <ArrowRight size={14} />

                </button>

                <p className="font-handwriting text-base text-muted/40 text-center">
                  Listen at your own pace. ♡
                </p>

              </div>

            </motion.div>
          )}

        </AnimatePresence>

      </div>

    </section>
  );
};

export default Proposal;