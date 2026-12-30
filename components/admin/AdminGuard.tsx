import "server-only";

import {
  Suspense,
  type ReactNode,
} from "react";

import { redirect } from "next/navigation";

import { getAdminSession } from "@/lib/admin-auth";

import AdminSidebar from "@/components/admin/AdminSidebar";

interface AdminGuardProps {
  children: ReactNode;
}

async function ProtectedContent({
  children,
}: AdminGuardProps) {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-dvh bg-[#101114] text-zinc-100">
      <AdminSidebar />

      <main className="flex-1 min-w-0 px-5 pt-20 pb-8 lg:px-10 lg:pt-10">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function AdminGuard({
  children,
}: AdminGuardProps) {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh flex items-center justify-center bg-[#101114]">
          <p className="text-sm text-zinc-500 animate-pulse">
            Loading private workspace...
          </p>
        </div>
      }
    >
      <ProtectedContent>
        {children}
      </ProtectedContent>
    </Suspense>
  );
}