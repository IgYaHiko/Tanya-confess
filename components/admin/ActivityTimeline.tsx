import { Activity, Clock } from "lucide-react";

export interface ActivityItem {
  id: string;
  title: string;
  description?: string;
  timestamp: string;
}

interface ActivityTimelineProps {
  events?: ActivityItem[];
}

export default function ActivityTimeline({
  events = [],
}: ActivityTimelineProps) {
  return (
    <section className="rounded-xl border border-zinc-800 bg-[#18191d] p-5 md:p-6">
      <div className="flex items-center gap-3">
        <Activity
          size={20}
          className="text-emerald-400"
        />

        <div>
          <h2 className="font-medium">
            Activity timeline
          </h2>

          <p className="text-xs text-zinc-500 mt-1">
            Shared experience milestones
          </p>
        </div>
      </div>

      {events.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="p-4 bg-zinc-800/60 rounded-full">
            <Clock
              size={26}
              className="text-zinc-500"
            />
          </div>

          <p className="text-sm font-medium mt-5">
            No activity yet
          </p>

          <p className="text-xs text-zinc-500 mt-2 max-w-xs">
            Shared activity will appear here once
            the visitor chooses to share progress.
          </p>
        </div>
      ) : (
        <div className="mt-7">
          {events.map((event, index) => (
            <div
              key={event.id}
              className="relative flex gap-4 pb-7"
            >
              {index !== events.length - 1 && (
                <div className="absolute left-[5px] top-3 bottom-0 w-px bg-zinc-700" />
              )}

              <div className="relative mt-1.5 w-[11px] h-[11px] rounded-full bg-emerald-400 shrink-0" />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-medium">
                    {event.title}
                  </p>

                  <span className="text-[11px] text-zinc-500">
                    {new Date(
                      event.timestamp
                    ).toLocaleString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}
                  </span>
                </div>

                {event.description && (
                  <p className="text-xs text-zinc-500 mt-1">
                    {event.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}