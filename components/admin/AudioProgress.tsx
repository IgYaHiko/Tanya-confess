import {
  Headphones,
  Play,
  Pause,
  CheckCircle,
  Clock,
} from "lucide-react";

interface AudioProgressProps {
  currentTime?: number;
  duration?: number;
  completed?: boolean;
  status?: "playing" | "paused" | "completed";
  updatedAt?: string;
}

function formatTime(seconds: number) {
  const safe = Number.isFinite(seconds)
    ? Math.max(0, seconds)
    : 0;

  const minutes = Math.floor(safe / 60);

  const remainder = Math.floor(safe % 60);

  return `${String(minutes).padStart(2, "0")}:${String(
    remainder
  ).padStart(2, "0")}`;
}

export default function AudioProgress({
  currentTime = 0,
  duration = 0,
  completed = false,
  status,
  updatedAt,
}: AudioProgressProps) {
  const hasData = duration > 0;

  const percentage = hasData
    ? Math.max(
        0,
        Math.min(
          100,
          (currentTime / duration) * 100
        )
      )
    : 0;

  const StatusIcon = completed
    ? CheckCircle
    : status === "playing"
      ? Play
      : status === "paused"
        ? Pause
        : Clock;

  const statusText = completed
    ? "Completion reported"
    : status === "playing"
      ? "Playing at last update"
      : status === "paused"
        ? "Paused at last update"
        : "No progress shared";

  return (
    <section className="rounded-xl border border-zinc-800 bg-[#18191d] p-6">

      {/* Header */}

      <div className="flex items-center justify-between gap-3">

        <div className="flex items-center gap-3">

          <div className="bg-zinc-800 p-3 rounded-xl">
            <Headphones
              size={22}
              className="text-amber-400"
            />
          </div>

          <div>
            <h2 className="font-medium">
              Voice confession
            </h2>

            <p className="text-xs text-zinc-500 mt-1">
              Everything I wanted to say
            </p>
          </div>

        </div>

        <div className="flex items-center gap-1.5 text-xs text-zinc-400">

          <StatusIcon
            size={15}
            className={
              completed
                ? "text-emerald-400"
                : "text-zinc-400"
            }
          />

          {statusText}

        </div>

      </div>

      {/* Playback position */}

      <div className="flex justify-between items-end mt-10">

        <div>
          <p className="text-xs text-zinc-500">
            Playback position
          </p>

          <h2 className="text-4xl font-semibold tabular-nums mt-2">
            {hasData
              ? formatTime(currentTime)
              : "—"}
          </h2>
        </div>

        <p className="text-xl text-zinc-400 tabular-nums">
          {hasData
            ? `${percentage.toFixed(1)}%`
            : "—"}
        </p>

      </div>

      {/* Progress bar */}

      <div
        role="progressbar"
        aria-label="Shared audio playback position"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percentage)}
        className="h-2 rounded-full bg-zinc-800 overflow-hidden mt-6"
      >
        <div
          className="h-full bg-rose-500 rounded-full transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>

      <div className="flex justify-between mt-3 text-xs text-zinc-500">

        <span>
          {formatTime(currentTime)}
        </span>

        <span>
          {hasData
            ? formatTime(duration)
            : "—"}
        </span>

      </div>

      {/* Playback information */}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

        <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-4">

          <p className="text-xs text-zinc-500">
            Total duration
          </p>

          <p className="text-xl font-medium mt-2">
            {hasData
              ? formatTime(duration)
              : "—"}
          </p>

        </div>

        <div className="rounded-lg bg-zinc-900 border border-zinc-800 p-4">

          <p className="text-xs text-zinc-500">
            Completion
          </p>

          <p
            className={`text-xl font-medium mt-2 ${
              completed
                ? "text-emerald-400"
                : "text-zinc-300"
            }`}
          >
            {completed
              ? "Completed"
              : hasData
                ? "Not reported"
                : "—"}
          </p>

        </div>

      </div>

      {/* Last update */}

      <div className="border-t border-zinc-800 pt-5 mt-6">

        <p className="text-xs text-zinc-500">
          Last shared update
        </p>

        <p className="text-sm mt-2 text-zinc-300">
          {updatedAt
            ? new Date(updatedAt).toLocaleString(
                "en-IN",
                {
                  timeZone: "Asia/Kolkata",
                }
              )
            : "No updates yet"}
        </p>

        <p className="text-[11px] text-zinc-500 leading-relaxed mt-4">
          Playback position does not prove that
          every part of the recording was heard.
          Status reflects the last received update,
          not guaranteed live activity.
        </p>

      </div>

    </section>
  );
}