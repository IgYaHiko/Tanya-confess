"use client";

import { useState, useRef } from "react";

export default function useSubmitResponses() {
  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] = useState("");

  const submittingRef = useRef(false);

  const submitResponses = async (
    answers: Record<string, string>
  ) => {
    if (submittingRef.current) return false;

    submittingRef.current = true;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(
        "/api/responses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            answers,
            shareAnswers: true,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Unable to submit answers."
        );
      }

      return true;
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );

      return false;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return {
    submitResponses,
    isSubmitting,
    error,
  };
}