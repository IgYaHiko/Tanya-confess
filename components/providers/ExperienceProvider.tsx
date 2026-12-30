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

  const isAdminPage =
    pathname === "/admin" ||
    pathname.startsWith("/admin/");

  if (isAdminPage) {
    return <>{children}</>;
  }

  return (
    <RomanticExperience pathname={pathname}>
      {children}
    </RomanticExperience>
  );
}

function RomanticExperience({
  children,
  pathname,
}: {
  children: ReactNode;
  pathname: string;
}) {
  const menuRef = useRef<HTMLDivElement>(null);

  const [
    snowEnabled,
    setSnowEnabled,
    snowLoaded,
  ] = useLocalStorage("december-snow", true);

  const [
    soundEnabled,
    setSoundEnabled,
    soundLoaded,
  ] = useLocalStorage("december-sound", true);

  const [
    menuTutorialSeen,
    setMenuTutorialSeen,
    menuTutorialLoaded,
  ] = useLocalStorage(
    "december-menu-tutorial",
    false
  );

  const music = useMusic();

  const { playSound } = useSound(soundEnabled);

  const isLandingPage = pathname === "/";

  const isVoiceNotePage = pathname === "/proposal";

  const showMenuTutorial =
    isLandingPage &&
    menuTutorialLoaded &&
    !menuTutorialSeen;

  const isReady =
    snowLoaded &&
    soundLoaded &&
    music.isLoaded &&
    menuTutorialLoaded;

  const handleMenuClick = () => {
    if (isLandingPage && !menuTutorialSeen) {
      setMenuTutorialSeen(true);
    }

    playSound("click", 0.25);
  };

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

        {snowEnabled && <Snowfall />}

        <ChristmasLights />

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

        <div ref={menuRef} className="contents">

          <SettingsMenu
            snowEnabled={snowEnabled}
            musicEnabled={music.musicEnabled}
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

        {isLandingPage && (
          <MenuTutorial
            visible={showMenuTutorial}
            menuRef={menuRef}
            onDismiss={() => {
              setMenuTutorialSeen(true);
              playSound("click", 0.2);
            }}
          />
        )}

        {children}

      </main>

    </ExperienceContext.Provider>
  );
}