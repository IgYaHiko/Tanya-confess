"use client";

import { useState } from "react";
import Link from "next/link";
import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  LayoutDashboard,
  MessagesSquare,
  Activity,
  Headphones,
  LogOut,
  Menu,
  X,
  LoaderCircle,
  Snowflake,
  Heart,
} from "lucide-react";

const navigation = [
  {
    title: "Overview",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Responses",
    href: "/admin/responses",
    icon: MessagesSquare,
  },
  {
    title: "Activity",
    href: "/admin/activity",
    icon: Activity,
  },
  {
    title: "Audio",
    href: "/admin/audio",
    icon: Headphones,
  },
  {
  title: "Final response",
  href: "/admin/ending",
  icon: Heart,
},
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] =
    useState(false);

  const [error, setError] = useState("");

  const handleLogout = async () => {
    if (isLoggingOut) return;

    setIsLoggingOut(true);
    setError("");

    try {
      const response = await fetch(
        "/api/admin/logout",
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Logout failed");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Unable to sign out. Try again.");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <>
      {/* Mobile navigation button */}

      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
        aria-expanded={isOpen}
        className="lg:hidden fixed top-4 left-4 z-50 bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg cursor-pointer"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile backdrop */}

      {isOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 lg:hidden"
        />
      )}

      {/* Sidebar */}

      <aside
        className={`
          fixed lg:sticky top-0 left-0
          z-40 h-dvh w-64 shrink-0
          bg-[#121316]
          border-r border-zinc-800
          flex flex-col
          transition-transform duration-300
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Brand */}

        <div className="px-6 py-7 mt-12 lg:mt-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center">
              <Snowflake
                size={20}
                className="text-rose-300"
              />
            </div>

            <div>
              <h1 className="font-semibold text-sm">
                December Admin
              </h1>

              <p className="text-[11px] text-zinc-500 mt-1">
                Private workspace
              </p>
            </div>
          </div>
        </div>

        {/* Navigation */}

        <nav className="px-3 mt-4 space-y-1">
          <p className="px-3 mb-4 text-[10px] font-medium tracking-widest text-zinc-600">
            WORKSPACE
          </p>

          {navigation.map((item) => {
            const isActive =
              pathname === item.href;

            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                aria-current={
                  isActive ? "page" : undefined
                }
                className={`
                  flex items-center gap-3
                  px-3 py-3 rounded-lg
                  text-sm transition-colors
                  ${
                    isActive
                      ? "bg-zinc-800 text-white"
                      : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                  }
                `}
              >
                <Icon
                  size={18}
                  className={
                    isActive
                      ? "text-rose-300"
                      : "text-zinc-500"
                  }
                />

                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Bottom profile section */}

        <div className="mt-auto p-4">
          <div className="border-t border-zinc-800 pt-5">
            <div className="flex items-center gap-3 px-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-semibold">
                SK
              </div>

              <div>
                <p className="text-sm font-medium">
                  Subhro
                </p>

                <p className="text-[11px] text-zinc-500">
                  Administrator
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="w-full flex items-center gap-3 text-sm text-zinc-400 hover:text-red-400 hover:bg-zinc-900 px-3 py-3 rounded-lg cursor-pointer disabled:opacity-50"
            >
              {isLoggingOut ? (
                <LoaderCircle
                  size={18}
                  className="animate-spin"
                />
              ) : (
                <LogOut size={18} />
              )}

              Sign out
            </button>

            {error && (
              <p
                role="alert"
                className="text-xs text-red-400 mt-2"
              >
                {error}
              </p>
            )}
          </div>
        </div>
      </aside>
    </>
  );
}