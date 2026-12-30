"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";

import { useRouter } from "next/navigation";

import type {
  DashboardData,
  DashboardResponse,
} from "@/types/admin";

const REFRESH_INTERVAL = 15000;

export default function useAdminDashboard() {
  const router = useRouter();

  const [data, setData] =
    useState<DashboardData | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  const [isRefreshing, setIsRefreshing] =
    useState(false);

  const [autoRefresh, setAutoRefresh] =
    useState(true);

  const [error, setError] = useState("");

  const fetchingRef = useRef(false);

  const controllerRef =
    useRef<AbortController | null>(null);

  /* Fetch dashboard information */

  const fetchDashboard = useCallback(async () => {
    if (fetchingRef.current) return;

    fetchingRef.current = true;

    const controller = new AbortController();

    controllerRef.current = controller;

    setIsRefreshing(true);

    try {
      const response = await fetch(
        "/api/admin/dashboard",
        {
          method: "GET",
          cache: "no-store",
          credentials: "same-origin",
          signal: controller.signal,
        }
      );

      /* Expired authentication session */

      if (response.status === 401) {
        router.replace("/admin/login");
        router.refresh();
        return;
      }

      if (!response.ok) {
        throw new Error("Unable to load dashboard.");
      }

      const result =
        (await response.json()) as DashboardResponse;

      if (!result.success) {
        throw new Error("Dashboard request failed.");
      }

      if (!controller.signal.aborted) {
        setData(result.data);
        setError("");
      }
    } catch {
      if (!controller.signal.aborted) {
        setError(
          "Unable to refresh dashboard. Please retry."
        );
      }
    } finally {
      if (controllerRef.current === controller) {
        fetchingRef.current = false;

        if (!controller.signal.aborted) {
          setIsLoading(false);
          setIsRefreshing(false);
        }
      }
    }
  }, [router]);

  /* Initial dashboard request */

  useEffect(() => {
    void fetchDashboard();

    return () => {
      controllerRef.current?.abort();
      controllerRef.current = null;
      fetchingRef.current = false;
    };
  }, [fetchDashboard]);

  /* Automatic background refresh */

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        void fetchDashboard();
      }
    }, REFRESH_INTERVAL);

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void fetchDashboard();
      }
    };

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      window.clearInterval(interval);

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [autoRefresh, fetchDashboard]);

  return {
    data,
    isLoading,
    isRefreshing,
    autoRefresh,
    setAutoRefresh,
    error,
    refresh: fetchDashboard,
  };
}