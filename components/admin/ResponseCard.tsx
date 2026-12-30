import { MessageCircle } from "lucide-react";

interface ResponseCardProps {
  question: string;
  answer: string;
  questionNumber: number;
  timestamp?: string;
}

export default function ResponseCard({
  question,
  answer,
  questionNumber,
  timestamp,
}: ResponseCardProps) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-[#18191d] p-5 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[10px] tracking-widest text-zinc-500 uppercase">
          Question {questionNumber}
        </p>

        <MessageCircle
          size={17}
          className="text-violet-400"
        />
      </div>

      <h2 className="font-medium text-zinc-100 mt-4 leading-relaxed">
        {question}
      </h2>

      <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 mt-4">
        <p className="text-[10px] text-zinc-500 uppercase tracking-wider">
          Submitted answer
        </p>

        <p className="text-sm text-zinc-200 mt-2 leading-relaxed whitespace-pre-wrap break-words">
          {answer || "No answer submitted"}
        </p>
      </div>

      {timestamp && (
        <p className="text-[11px] text-zinc-600 mt-4">
          {new Date(timestamp).toLocaleString(
            "en-IN",
            {
              timeZone: "Asia/Kolkata",
            }
          )}
        </p>
      )}
    </article>
  );
}