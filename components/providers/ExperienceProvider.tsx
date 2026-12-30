"use client";

import {
  createContext,
  useContext,
  useRef,
  type ReactNode,
} from "react";

import { usePathname } from "next/navigation";

import ChristmasLights from "@/components/effects/ChristmasLights";
import Snowfall from "@/components/effects/snowfalls";

import MusicPlayer from "@/components/controls/MusicPlayer";
import SettingsMenu from "@/components/controls/SettingsMenu";
import MenuTutorial from "@/components/controls/MenuTutorial";

import useLocalStorage from "@/hooks/useLocalStorage";
import useMusic from "@/hooks/useMusic";
import useSound from "@/hooks/useSound";

/* =====================================
   EXPERIENCE CONTEXT
===================================== */

interface ExperienceContextType {
  playSound: ReturnType<typeof useSound>["playSound"];
}

const ExperienceContext =
  createContext<ExperienceContextType | null>(
    null
  );

export const useExperience = () => {
  const context = useContext(
    ExperienceContext
  );

  if (!context) {
    throw new Error(
      "useExperience must be used inside ExperienceProvider"
    );
  }

  return context;
};

/* =====================================
   GLOBAL EXPERIENCE PROVIDER
===================================== */

export default function ExperienceProvider({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  const menuRef =
    useRef<HTMLDivElement>(null);

  /* =====================================
     PERSISTENT SETTINGS
  ===================================== */

  const [
    snowEnabled,
    setSnowEnabled,
    snowLoaded,
  ] = useLocalStorage(
    "december-snow",
    true
  );

  const [
    soundEnabled,
    setSoundEnabled,
    soundLoaded,
  ] = useLocalStorage(
    "december-sound",
    true
  );

  /* First-time menu tutorial */

  const [
    menuTutorialSeen,
    setMenuTutorialSeen,
    menuTutorialLoaded,
  ] = useLocalStorage(
    "december-menu-tutorial",
    false
  );

  /* =====================================
     MUSIC AND SOUND
  ===================================== */

  const music = useMusic();

  const { playSound } =
    useSound(soundEnabled);

  /* =====================================
     ROUTE CONDITIONS
  ===================================== */

  const isLandingPage =
    pathname === "/";

  const isVoiceNotePage =
    pathname === "/proposal";

  const showMenuTutorial =
    isLandingPage &&
    menuTutorialLoaded &&
    !menuTutorialSeen;

  /* =====================================
     TUTORIAL CONTROLS
  ===================================== */

  const dismissMenuTutorial = () => {
    setMenuTutorialSeen(true);
  };

  const handleMenuClick = () => {
    /* Mark tutorial as completed */

    if (
      isLandingPage &&
      !menuTutorialSeen
    ) {
      dismissMenuTutorial();
    }

    playSound("click", 0.25);
  };

  /* =====================================
     LOADING STATE
  ===================================== */

  const isReady =
    snowLoaded &&
    soundLoaded &&
    music.isLoaded &&
    menuTutorialLoaded;

  if (!isReady) {
    return (
      <main className="min-h-dvh flex items-center justify-center">
        <p className="font-handwriting text-muted text-2xl animate-pulse">
          A little December magic ♡
        </p>
      </main>
    );
  }

  /* =====================================
     MAIN EXPERIENCE
  ===================================== */

  return (
    <ExperienceContext.Provider
      value={{ playSound }}
    >
      <main className="relative min-h-dvh overflow-hidden">

        {/* Global snowfall */}

        {snowEnabled && <Snowfall />}

        {/* Christmas decorations */}

        <ChristmasLights />

        {/* =====================================
            BACKGROUND MUSIC PLAYER
        ===================================== */}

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

        {/* =====================================
            GLOBAL SETTINGS MENU
        ===================================== */}

        <div
          ref={menuRef}
          className="contents"
        >
          <SettingsMenu
            snowEnabled={snowEnabled}
            musicEnabled={
              music.musicEnabled
            }
            soundEnabled={soundEnabled}
            onToggleSnow={() => {
              playSound("toggle");

              setSnowEnabled(
                (previous) => !previous
              );
            }}
            onToggleMusic={() => {
              playSound("toggle");

              music.toggleMusic();
            }}
            onToggleSound={() => {
              setSoundEnabled(
                (previous) => !previous
              );
            }}
            onMenuClick={handleMenuClick}
          />
        </div>

        {/* =====================================
            FIRST-TIME MENU TUTORIAL
        ===================================== */}

        {isLandingPage && (
          <MenuTutorial
            visible={showMenuTutorial}
            menuRef={menuRef}
            onDismiss={() => {
              dismissMenuTutorial();

              playSound("click", 0.2);
            }}
          />
        )}

        {/* =====================================
            CURRENT ROUTE
        ===================================== */}

        {children}

      </main>
    </ExperienceContext.Provider>
  );
}