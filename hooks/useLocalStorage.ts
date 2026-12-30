"use client";

import {
  useState,
  useEffect,
  useCallback,
  type SetStateAction,
} from "react";

function useLocalStorage<T>(
  key: string,
  initialValue: T
) {
  const [value, setValue] = useState<T>(initialValue);
  const [isLoaded, setIsLoaded] = useState(false);

  // Restore saved state after mounting
  useEffect(() => {
    try {
      const storedValue = localStorage.getItem(key);

      if (storedValue !== null) {
        setValue(JSON.parse(storedValue));
      }
    } catch (error) {
      console.error("Failed to restore:", key, error);
    } finally {
      setIsLoaded(true);
    }
  }, [key]);

  // Save state whenever it changes
  useEffect(() => {
    if (!isLoaded) return;

    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error("Failed to save:", key, error);
    }
  }, [key, value, isLoaded]);

  const reset = useCallback(() => {
    setValue(initialValue);
  }, [initialValue]);

  return [
    value,
    setValue as React.Dispatch<SetStateAction<T>>,
    isLoaded,
    reset,
  ] as const;
}

export default useLocalStorage;