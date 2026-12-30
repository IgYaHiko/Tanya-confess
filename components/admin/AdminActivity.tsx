"use client";

import {
  Activity,
  MessagesSquare,
  Headphones,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import AdminHeader from "@/components/admin/AdminHeader";
import ActivityTimeline from "@/components/admin/ActivityTimeline";

import useAdminDashboard from "@/hooks/useAdminDashboard";

export default function AdminActivity() {
  const {
    data,
    isLoading,
    isRefreshing,
    autoRefresh,
    setAutoRefresh,
    error,
    refresh,
  } = useAdminDashboard();

  const activities = data?.activities ?? [];

  const cards = [
    {
      label: "Recent activity",
      value: activities.length,
      icon: Activity,
      color: "text-emerald-400",
    },
    {
      label: "Response submissions",
      value: data?.totalSubmissions ?? 0,
      icon: MessagesSquare,
      color: "text-violet-400",
    },
    {
      label: "Audio progress",
      value: data?.audio
        ? `${data.audio.percentage.toFixed(1)}%`
        : "—",
      icon: Headphones,
      color: "text-amber-400",
    },
  ];

  return (
    <>
      {/* Page header */}

      <AdminHeader
        title="Activity"
        description="A timeline of shared moments from the December experience."
      />

      {/* Refresh controls */}

      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">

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

      {/* Error state */}

      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300 mb-6"
        >
          <AlertCircle size={18} className="shrink-0" />

          {error}
        </div>
      )}

      {/* Loading state */}

      {isLoading ? (
        <div className="min-h-[350px] rounded-xl border border-zinc-800 bg-[#18191d] flex flex-col items-center justify-center gap-4">

          <LoaderCircle
            size={28}
            className="animate-spin text-zinc-500"
          />

          <p className="text-sm text-zinc-500">
            Loading activity...
          </p>

        </div>
      ) : data ? (
        <>

          {/* Activity summary */}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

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

                  <h2 className="text-3xl font-semibold mt-5 tabular-nums">
                    {card.value}
                  </h2>

                </article>
              );
            })}

          </div>

          {/* Activity timeline */}

          <ActivityTimeline events={activities} />

          {/* Last refresh information */}

          <div className="flex flex-wrap items-center justify-between gap-3 mt-5 px-1">

            <p className="text-xs text-zinc-500">
              Showing {activities.length} recent shared activities
            </p>

            <p className="text-xs text-zinc-500">
              Last refreshed:{" "}

              {new Date(data.fetchedAt).toLocaleTimeString(
                "en-IN",
                {
                  timeZone: "Asia/Kolkata",
                }
              )}
            </p>

          </div>

        </>
      ) : (
        <div className="rounded-xl border border-zinc-800 p-8 text-center text-sm text-zinc-400">
          Activity data is unavailable. Try refreshing.
        </div>
      )}
    </>
  );
}