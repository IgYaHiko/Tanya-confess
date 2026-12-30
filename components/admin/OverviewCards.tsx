import {
  Users,
  MessagesSquare,
  Headphones,
  Heart,
} from "lucide-react";

interface OverviewCardsProps {
  sessions: number;
  responses: number;
  audioPosition: string;
  endingReached: boolean | null;
}

export default function OverviewCards({
  sessions,
  responses,
  audioPosition,
  endingReached,
}: OverviewCardsProps) {
  const cards = [
    {
      label: "Shared sessions",
      value: sessions,
      description: "Consented sessions",
      icon: Users,
      color: "text-blue-400",
    },
    {
      label: "Responses",
      value: responses,
      description: "Submitted answers",
      icon: MessagesSquare,
      color: "text-violet-400",
    },
    {
      label: "Audio position",
      value: audioPosition,
      description: "Last shared playback position",
      icon: Headphones,
      color: "text-amber-400",
    },
    {
      label: "Ending reached",
      value:
        endingReached === null
          ? "—"
          : endingReached
            ? "Yes"
            : "Not yet",
      description: "Shared completion status",
      icon: Heart,
      color: "text-rose-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="rounded-xl border border-zinc-800 bg-[#18191d] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-xs text-zinc-400">
                {card.label}
              </p>

              <Icon
                size={18}
                className={card.color}
              />
            </div>

            <h2 className="text-3xl font-semibold tracking-tight mt-5">
              {card.value}
            </h2>

            <p className="text-[11px] text-zinc-500 mt-2">
              {card.description}
            </p>
          </div>
        );
      })}
    </div>
  );
}