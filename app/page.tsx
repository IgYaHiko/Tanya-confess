"use client";

import { useRouter } from "next/navigation";

import Landing from "@/components/screens/Landing";

import {
  useExperience,
} from "@/components/providers/ExperienceProvider";

export default function Home() {
  const router = useRouter();

  const { playSound } = useExperience();

  const handleOpenLetter = () => {
    playSound("envelope", 0.4);

    router.push("/questions");
  };

  return (
    <Landing onOpen={handleOpenLetter} />
  );
}