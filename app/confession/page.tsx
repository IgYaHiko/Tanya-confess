"use client";

import { useRouter } from "next/navigation";

import Confession from "@/components/screens/Confession";

import {
  useExperience,
} from "@/components/providers/ExperienceProvider";

export default function ConfessionPage() {
  const router = useRouter();

  const { playSound } = useExperience();

  const handlePrevious = () => {
    router.push("/questions");

    playSound("transition", 0.25);
  };

  return (
    <Confession
      onPrevious={handlePrevious}
    />
  );
}