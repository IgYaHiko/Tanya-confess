import type { ReactNode } from "react";

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-[#101114] text-zinc-100 font-body">
      {children}
    </div>
  );
}