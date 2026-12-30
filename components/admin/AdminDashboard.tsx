"use client";

import {
  MessagesSquare,
  MessageCircle,
  Headphones,
  CheckCircle,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  Database,
} from "lucide-react";

import AdminHeader from "@/components/admin/AdminHeader";
import AudioProgress from "@/components/admin/AudioProgress";
import ActivityTimeline from "@/components/admin/ActivityTimeline";

import useAdminDashboard from "@/hooks/useAdminDashboard";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds)) return "—";

  const safe = Math.max(0, seconds);

  const minutes = Math.floor(safe / 60);

  const remaining = Math.floor(safe % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}`;
}

export default function AdminDashboard() {
  const {
    data,
    isLoading,
    isRefreshing,
    autoRefresh,
    setAutoRefresh,
    error,
    refresh,
  } = useAdminDashboard();

  const audio = data?.audio;

  const cards = [
    {
      label: "Response submissions",
      value: data?.totalSubmissions ?? "—",
      description: "Latest 50 submissions",
      icon: MessagesSquare,
      color: "text-blue-400",
    },

    {
      label: "Submitted answers",
      value: data?.totalAnswers ?? "—",
      description: "Answers received",
      icon: MessageCircle,
      color: "text-violet-400",
    },

    {
      label: "Audio position",
      value: audio
        ? formatTime(audio.currentTime)
        : "—",
      description: "Last shared playback position",
      icon: Headphones,
      color: "text-amber-400",
    },

    {
      label: "Audio progress",
      value: audio
        ? `${audio.percentage.toFixed(1)}%`
        : "—",

      description: audio?.completed
        ? "Completion reported"
        : "Percentage of duration reached",

      icon: CheckCircle,
      color: "text-emerald-400",
    },
  ];

  return (
    <>

      {/* Dashboard header */}

      <AdminHeader
        title="Overview"
        description="Welcome back, Subhro. Here's your December experience summary."
      />

      {/* Refresh controls */}

      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">

        <div className="flex items-center gap-3">

          <button
            type="button"
            role="switch"
            aria-checked={autoRefresh}
            onClick={() =>
              setAutoRefresh((previous) => !previous)
            }
            className="flex items-center gap-2 text-xs text-zinc-400 cursor-pointer"
          >
            <div
              className={`relative w-8 h-[18px] rounded-full transition-colors ${
                autoRefresh
                  ? "bg-emerald-600"
                  : "bg-zinc-700"
              }`}
            >
              <div
                className={`absolute top-0.5 left-0.5 w-3.5 h-3.5 rounded-full bg-white transition-transform ${
                  autoRefresh
                    ? "translate-x-3.5"
                    : "translate-x-0"
                }`}
              />
            </div>

            Auto-refresh
          </button>

          {autoRefresh && (
            <span className="text-[11px] text-zinc-600">
              Every 15 seconds
            </span>
          )}

        </div>

        <button
          type="button"
          disabled={isRefreshing}
          onClick={() => void refresh()}
          className="flex items-center gap-2 text-xs border border-zinc-800 bg-zinc-900 rounded-lg px-3 py-2 text-zinc-300 hover:bg-zinc-800 cursor-pointer disabled:opacity-50"
        >
          <RefreshCw
            size={14}
            className={
              isRefreshing ? "animate-spin" : ""
            }
          />

          Refresh
        </button>

      </div>

      {/* Error message */}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300 mb-6"
        >
          <AlertCircle
            size={18}
            className="shrink-0"
          />

          {error}
        </div>
      )}

      {/* Initial loading */}

      {isLoading ? (
        <div className="min-h-[400px] rounded-xl border border-zinc-800 bg-[#18191d] flex flex-col items-center justify-center gap-4">

          <LoaderCircle
            size={28}
            className="animate-spin text-zinc-500"
          />

          <p className="text-sm text-zinc-500">
            Loading dashboard...
          </p>

        </div>
      ) : (

        <>

          {/* Overview statistics */}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">

            {cards.map((card) => {
              const Icon = card.icon;

              return (
                <article
                  key={card.label}
                  className="rounded-xl border border-zinc-800 bg-[#18191d] p-5"
                >

                  <div className="flex items-center justify-between gap-3">

                    <p className="text-xs text-zinc-400">
                      {card.label}
                    </p>

                    <Icon
                      size={18}
                      className={card.color}
                    />

                  </div>

                  <h2 className="text-3xl font-semibold tracking-tight mt-5 tabular-nums">
                    {card.value}
                  </h2>

                  <p className="text-[11px] text-zinc-500 mt-2">
                    {card.description}
                  </p>

                </article>
              );
            })}

          </div>

          {/* Audio and activity sections */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 mt-6">

            <AudioProgress
              currentTime={audio?.currentTime ?? 0}
              duration={audio?.duration ?? 0}
              completed={audio?.completed ?? false}
              status={audio?.status}
              updatedAt={audio?.updatedAt ?? undefined}
            />

            <ActivityTimeline
              events={data?.activities ?? []}
            />

          </div>

          {/* Database and refresh information */}

          <div className="rounded-xl border border-zinc-800 bg-[#18191d] p-5 mt-6 flex flex-wrap items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <Database
                size={20}
                className="text-amber-400"
              />

              <div>

                <p className="text-sm font-medium">
                  Firebase Firestore
                </p>

                <p className="text-xs text-zinc-500 mt-1">
                  before-december-ends
                </p>

              </div>

            </div>

            <div className="text-right">

              <div className="flex items-center justify-end gap-2">

                <span
                  className={`w-2 h-2 rounded-full ${
                    data && !error
                      ? "bg-emerald-400"
                      : "bg-zinc-600"
                  }`}
                />

                <p className="text-xs text-zinc-400">
                  {data && !error
                    ? "Data retrieved successfully"
                    : "Connection not confirmed"}
                </p>

              </div>

              <p className="text-[11px] text-zinc-500 mt-2">
                Last refreshed:{" "}

                {data?.fetchedAt
                  ? new Date(
                      data.fetchedAt
                    ).toLocaleTimeString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })
                  : "—"}
              </p>

            </div>

          </div>

        </>
      )}

    </>
  );
}