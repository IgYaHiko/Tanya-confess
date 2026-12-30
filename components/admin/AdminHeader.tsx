import { ShieldCheck } from "lucide-react";

interface AdminHeaderProps {
  title: string;
  description: string;
}

export default function AdminHeader({
  title,
  description,
}: AdminHeaderProps) {
  return (
    <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          {title}
        </h1>

        <p className="text-sm text-zinc-400 mt-2">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <ShieldCheck
          size={16}
          className="text-emerald-400"
        />

        Authenticated session
      </div>
    </header>
  );
}