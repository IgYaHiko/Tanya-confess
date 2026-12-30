"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";

import { usePathname } from "next/navigation";

import ChristmasLights from "@/components/effects/ChristmasLights";
import Snowfall from "@/components/effects/snowfalls";

import MusicPlayer from "@/components/controls/MusicPlayer";
import SettingsMenu from "@/components/controls/SettingsMenu";

import useLocalStorage from "@/hooks/useLocalStorage";
import useMusic from "@/hooks/useMusic";
import useSound from "@/hooks/useSound";

interface ExperienceContextType {
  playSound: ReturnType<typeof useSound>["playSound"];
}

const ExperienceContext =
  createContext<ExperienceContextType | null>(null);

export const useExperience = () => {
  const context = useContext(ExperienceContext);

  if (!context) {
    throw new Error(
      "useExperience must be used inside ExperienceProvider"
    );
  }

  return context;
};

export default function ExperienceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  const [snowEnabled, setSnowEnabled, snowLoaded] =
    useLocalStorage("december-snow", true);

  const [soundEnabled, setSoundEnabled, soundLoaded] =
    useLocalStorage("december-sound", true);

  const music = useMusic();

  const { playSound } = useSound(soundEnabled);

  /* Disable background playlist on voice-note route */

  const isVoiceNotePage = pathname === "/proposal";

  const isReady =
    snowLoaded &&
    soundLoaded &&
    music.isLoaded;

  if (!isReady) {
    return (
      <main className="min-h-dvh flex items-center justify-center">

        <p className="font-handwriting text-muted text-2xl animate-pulse">
          A little December magic ♡
        </p>

      </main>
    );
  }

  return (
    <ExperienceContext.Provider value={{ playSound }}>

      <main className="relative min-h-dvh overflow-hidden">

        {/* Global effects */}

        {snowEnabled && <Snowfall />}

        <ChristmasLights />

        {/* Background music */}
        {/* Unmount during the voice confession */}

        {!isVoiceNotePage && (
          <MusicPlayer
            enabled={music.musicEnabled}
            isExpanded={music.isExpanded}
            onToggleExpanded={() => {
              playSound("click", 0.25);

              music.toggleExpanded();
            }}
          />
        )}

        {/* Global settings */}

        <SettingsMenu
          snowEnabled={snowEnabled}
          musicEnabled={music.musicEnabled}
          soundEnabled={soundEnabled}
          onToggleSnow={() => {
            playSound("toggle");

            setSnowEnabled((previous) => !previous);
          }}
          onToggleMusic={() => {
            playSound("toggle");

            music.toggleMusic();
          }}
          onToggleSound={() => {
            setSoundEnabled((previous) => !previous);
          }}
          onMenuClick={() => {
            playSound("click");
          }}
        />

        {/* Current route */}

        {children}

      </main>

    </ExperienceContext.Provider>
  );
}