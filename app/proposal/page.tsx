"use client";

import { useRouter } from "next/navigation";

import Proposal from "@/components/screens/Proposal";

import {
  useExperience,
} from "@/components/providers/ExperienceProvider";

export default function ProposalPage() {
  const router = useRouter();

  const { playSound } = useExperience();

  const handlePrevious = () => {
    playSound("transition", 0.25);

    router.push("/confession");
  };

  const handleContinue = () => {
    playSound("transition", 0.35);

    router.push("/ending");
  };

  return (
    <Proposal
      onPrevious={handlePrevious}
      onContinue={handleContinue}
    />
  );
}