"use client";

import useLocalStorage from "@/hooks/useLocalStorage";

const useMusic = () => {
  const [musicEnabled, setMusicEnabled, musicLoaded] =
    useLocalStorage("december-music", true);

  const [isExpanded, setIsExpanded, expandedLoaded] =
    useLocalStorage("december-music-expanded", false);

  const toggleMusic = () => {
    setMusicEnabled((prev) => !prev);
  };

  const toggleExpanded = () => {
    setIsExpanded((prev) => !prev);
  };

  return {
    musicEnabled,
    isExpanded,
    toggleMusic,
    toggleExpanded,
    isLoaded: musicLoaded && expandedLoaded,
  };
};

export default useMusic;