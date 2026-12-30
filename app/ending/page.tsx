"use client";

import { useRouter } from "next/navigation";

import Ending from "@/components/screens/Ending";

import {
  useExperience,
} from "@/components/providers/ExperienceProvider";

export default function EndingPage() {
  const router = useRouter();

  const { playSound } = useExperience();

  const handlePrevious = () => {
    router.push("/proposal");

    playSound("transition", 0.25);
  };

  return (
    <Ending onPrevious={handlePrevious} />
  );
}