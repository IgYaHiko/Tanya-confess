"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

import {
  LockKeyhole,
  User,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [isLoading, setIsLoading] =
    useState(false);

  const [error, setError] = useState("");

  const handleLogin = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isLoading) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Login failed.");
        return;
      }

      router.replace("/admin");
      router.refresh();
    } catch {
      setError(
        "Unable to connect. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-dvh bg-[#101114] text-zinc-100 flex items-center justify-center px-5 py-10 font-body">

      <div className="w-full max-w-sm">

        {/* Admin icon */}

        <div className="w-14 h-14 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-7">
          <LockKeyhole
            size={25}
            className="text-zinc-300"
          />
        </div>

        {/* Heading */}

        <h1 className="text-3xl font-semibold tracking-tight">
          Welcome back.
        </h1>

        <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
          Sign in to your private December dashboard.
        </p>

        {/* Login form */}

        <form
          onSubmit={handleLogin}
          className="mt-8 space-y-5"
        >

          {/* Username */}

          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium mb-2"
            >
              Username
            </label>

            <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 focus-within:border-zinc-500">

              <User
                size={17}
                className="text-zinc-500"
              />

              <input
                id="username"
                type="text"
                value={username}
                onChange={(event) =>
                  setUsername(event.target.value)
                }
                placeholder="Enter your username"
                autoComplete="username"
                maxLength={100}
                required
                disabled={isLoading}
                className="w-full min-w-0 py-3.5 bg-transparent outline-none text-sm placeholder:text-zinc-600"
              />
            </div>
          </div>

          {/* Password */}

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium mb-2"
            >
              Password
            </label>

            <div className="flex items-center gap-3 bg-zinc-900 border border-zinc-800 rounded-xl px-4 focus-within:border-zinc-500">

              <Lock
                size={17}
                className="text-zinc-500"
              />

              <input
                id="password"
                type={
                  showPassword ? "text" : "password"
                }
                value={password}
                onChange={(event) =>
                  setPassword(event.target.value)
                }
                placeholder="Enter your password"
                autoComplete="current-password"
                maxLength={256}
                required
                disabled={isLoading}
                className="w-full min-w-0 py-3.5 bg-transparent outline-none text-sm placeholder:text-zinc-600"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((previous) => !previous)
                }
                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }
                className="text-zinc-500 hover:text-white cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff size={17} />
                ) : (
                  <Eye size={17} />
                )}
              </button>
            </div>
          </div>

          {/* Login error */}

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 rounded-lg p-3 text-sm text-red-400"
            >
              <AlertCircle
                size={16}
                className="shrink-0"
              />

              {error}
            </div>
          )}

          {/* Submit button */}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-zinc-100 text-zinc-900 py-3.5 font-medium text-sm flex items-center justify-center gap-2 hover:bg-white disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <>
                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />

                Signing in...
              </>
            ) : (
              <>
                Sign in

                <ArrowRight size={17} />
              </>
            )}
          </button>
        </form>

        {/* Footer */}

        <div className="border-t border-zinc-800 mt-9 pt-6 text-center">

          <p className="text-xs text-zinc-500">
            Before December Ends © 2026
          </p>

          <p className="text-[11px] text-zinc-600 mt-2">
            Private administrator access
          </p>
        </div>
      </div>
    </main>
  );
}