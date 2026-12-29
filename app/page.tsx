"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import ChristmasLights from "@/components/effects/ChristmasLights";
import Snowfall from "@/components/effects/snowfalls";
import Landing from "@/components/screens/Landing";
import SettingsMenu from "@/components/controls/SettingsMenu";
import useSound from "@/hooks/useSound";
export default function Home() {
  const [hasStarted, setHasStarted] = useState(false);
  const [snowEnabled, setSnowEnabled] = useState(true);

  const [musicEnabled, setMusicEnabled] = useState(false);

const [soundEnabled, setSoundEnabled] = useState(true);
const { playSound } = useSound(soundEnabled);
const handleOpenLetter = () => {
  playSound("envelope");
  setHasStarted(true);
};

  return (
    <main className="relative min-h-dvh overflow-hidden">

      {snowEnabled && <Snowfall />}
       <ChristmasLights />

       <SettingsMenu
  snowEnabled={snowEnabled}
  musicEnabled={musicEnabled}
  soundEnabled={soundEnabled}

  onToggleSnow={() => {
    playSound("toggle");
    setSnowEnabled((prev) => !prev);
  }}

  onToggleMusic={() => {
    playSound("toggle");
    setMusicEnabled((prev) => !prev);
  }}

  onToggleSound={() => {
    setSoundEnabled((prev) => !prev);
  }}

  onMenuClick={() => playSound("click")}
/>

      <AnimatePresence mode="wait">

        {!hasStarted ? (
        <Landing
    key="landing"
    onOpen={handleOpenLetter}
    />
        ) : (
          <motion.div
            key="questions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative z-10 min-h-dvh flex items-center justify-center"
          >
            <h1 className="font-heading text-4xl">
              Chapter One
            </h1>
          </motion.div>
        )}

      </AnimatePresence>

    </main>
  );
}