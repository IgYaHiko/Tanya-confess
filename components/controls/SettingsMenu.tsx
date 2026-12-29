"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Snowflake,
  Music2,
  Volume2,
} from "lucide-react";

interface SettingsMenuProps {
  snowEnabled: boolean;
  musicEnabled: boolean;
  soundEnabled: boolean;

  onToggleSnow: () => void;
  onToggleMusic: () => void;
  onToggleSound: () => void;
  onMenuClick: () => void;
}

const SettingsMenu = ({
  snowEnabled,
  musicEnabled,
  soundEnabled,
  onToggleSnow,
  onToggleMusic,
  onToggleSound,
  onMenuClick, // Add this
}: SettingsMenuProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const settings = [
    {
      label: "Snowfall",
      description: "A little winter magic",
      icon: Snowflake,
      enabled: snowEnabled,
      onToggle: onToggleSnow,
    },
    {
      label: "Music",
      description: "A soundtrack for our story",
      icon: Music2,
      enabled: musicEnabled,
      onToggle: onToggleMusic,
    },
    {
      label: "Sound effects",
      description: "It's all in the little details",
      icon: Volume2,
      enabled: soundEnabled,
      onToggle: onToggleSound,
    },
  ];

  return (
    <>
      {/* Hamburger / Close button */}

      <motion.button
        type="button"
        onClick={() => {
  onMenuClick();
  setIsOpen((prev) => !prev);
}}
        whileTap={{ scale: 0.9 }}
        aria-label={isOpen ? "Close settings" : "Open settings"}
        aria-expanded={isOpen}
        className="fixed top-16 right-6 z-[100] w-12 h-12 flex flex-col items-center justify-center gap-[6px] cursor-pointer"
      >
        <motion.span
          animate={{
            rotate: isOpen ? 45 : 0,
            y: isOpen ? 7 : 0,
          }}
          className="w-7 h-px bg-accent"
        />

        <motion.span
          animate={{
            opacity: isOpen ? 0 : 1,
            scaleX: isOpen ? 0 : 1,
          }}
          className="w-5 h-px bg-accent"
        />

        <motion.span
          animate={{
            rotate: isOpen ? -45 : 0,
            y: isOpen ? -7 : 0,
          }}
          className="w-7 h-px bg-accent"
        />
      </motion.button>

      {/* Full-screen menu */}

      <AnimatePresence>
        {isOpen && (
          <motion.section
            key="settings-menu"
            initial={{
              x: "100%",
              opacity: 0,
            }}
            animate={{
              x: 0,
              opacity: 1,
            }}
            exit={{
              x: "100%",
              opacity: 0,
            }}
            transition={{
              duration: 0.65,
              ease: [0.22, 1, 0.36, 1],
            }}
            aria-label="Settings"
            className="fixed inset-0 z-[90] bg-[#291019] overflow-y-auto flex flex-col px-8 py-24 md:px-20"
          >
            <div className="w-full max-w-lg mx-auto my-auto">

              {/* Heading */}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <p className="text-accent text-[10px] tracking-[0.4em]">
                  MAKE YOURSELF COMFORTABLE
                </p>

                <h2 className="font-heading text-6xl mt-4">
                  Little settings
                  <span className="text-accent">.</span>
                </h2>
              </motion.div>

              {/* Settings options */}

              <div className="mt-10">
                {settings.map((setting, index) => (
                  <motion.div
                    key={setting.label}
                    initial={{
                      opacity: 0,
                      x: 30,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      duration: 0.5,
                      delay: 0.3 + index * 0.1,
                    }}
                    className="flex items-center gap-4 py-6 border-b border-accent/15"
                  >
                    <setting.icon
                      size={23}
                      strokeWidth={1.2}
                      className="text-accent"
                    />

                    <div className="flex-1">
                      <h3 className="font-heading text-2xl">
                        {setting.label}
                      </h3>

                      <p className="text-xs text-muted/50 mt-1">
                        {setting.description}
                      </p>
                    </div>

                    {/* Toggle switch */}

                    <button
                      type="button"
                      role="switch"
                      aria-label={setting.label}
                      aria-checked={setting.enabled}
                      onClick={setting.onToggle}
                      className={`w-11 h-6 rounded-full p-1 flex items-center transition-colors duration-300 cursor-pointer ${
                        setting.enabled
                          ? "bg-primary justify-end"
                          : "bg-white/15 justify-start"
                      }`}
                    >
                      <motion.span
                        layout
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                        className="w-4 h-4 rounded-full bg-foreground"
                      />
                    </button>
                  </motion.div>
                ))}
              </div>

              {/* Footer */}

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="font-handwriting text-2xl text-muted text-center mt-12"
              >
                A little December magic ♡
              </motion.p>

            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
};

export default SettingsMenu;