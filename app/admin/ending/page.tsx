import { redirect } from "next/navigation";

import {
  Heart,
  Mail,
  Clock,
  MessageCircle,
} from "lucide-react";

import AdminGuard from "@/components/admin/AdminGuard";
import AdminHeader from "@/components/admin/AdminHeader";

import { getAdminDb } from "@/lib/firebase-admin";
import { getAdminSession } from "@/lib/admin-auth";

async function EndingContent() {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const db = getAdminDb();

  const snapshot = await db
    .collection("endingResponses")
    .orderBy("submittedAt", "desc")
    .limit(20)
    .get();

  return (
    <>
      <AdminHeader
        title="Final response"
        description="View voluntarily submitted ending responses."
      />

      {snapshot.empty ? (
        <div className="min-h-[350px] rounded-xl border border-zinc-800 bg-[#18191d] flex flex-col items-center justify-center text-center p-6">

          <Heart
            size={34}
            strokeWidth={1.3}
            className="text-zinc-500"
          />

          <h2 className="text-lg font-medium mt-5">
            Awaiting response
          </h2>

          <p className="text-sm text-zinc-500 mt-2">
            No final response has been submitted.
          </p>

        </div>
      ) : (
        <div className="space-y-6">

          {snapshot.docs.map((doc) => {
            const response = doc.data();

            const decision =
              response.decision === "yes"
                ? "Yes ❤️"
                : response.decision === "no"
                  ? "No"
                  : "Needs more time";

            const decisionColor =
              response.decision === "yes"
                ? "text-emerald-400"
                : response.decision === "no"
                  ? "text-rose-300"
                  : "text-amber-400";

            return (
              <section
                key={doc.id}
                className="rounded-xl border border-zinc-800 bg-[#18191d] p-6"
              >

                {/* Final decision */}

                <div className="flex items-center gap-3">
                  <Heart
                    size={22}
                    className="text-rose-400"
                  />

                  <p className="text-sm text-zinc-400">
                    Submitted decision
                  </p>
                </div>

                <h2
                  className={`text-4xl font-semibold mt-5 ${decisionColor}`}
                >
                  {decision}
                </h2>

                {/* Letter status */}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">

                  <div className="border border-zinc-800 rounded-xl bg-zinc-900 p-4">
                    <Mail
                      size={18}
                      className="text-amber-400"
                    />

                    <p className="text-xs text-zinc-500 mt-3">
                      Last letter
                    </p>

                    <p className="text-lg font-medium mt-2">
                      {response.letterOpened === true
                        ? "Opened"
                        : response.letterOpened === false
                          ? "Not opened at submission"
                          : "Not shared"}
                    </p>
                  </div>

                  {/* Timestamp */}

                  <div className="border border-zinc-800 rounded-xl bg-zinc-900 p-4">
                    <Clock
                      size={18}
                      className="text-blue-400"
                    />

                    <p className="text-xs text-zinc-500 mt-3">
                      Submitted at
                    </p>

                    <p className="text-sm font-medium mt-2">
                      {response.submittedAt
                        ?.toDate()
                        .toLocaleString("en-IN", {
                          timeZone: "Asia/Kolkata",
                        }) || "Unavailable"}
                    </p>
                  </div>

                </div>

                {/* Optional message */}

                <div className="mt-6 border border-zinc-800 bg-zinc-900 rounded-xl p-5">
                  <div className="flex items-center gap-2">

                    <MessageCircle
                      size={17}
                      className="text-violet-400"
                    />

                    <p className="text-xs text-zinc-400">
                      Personal message
                    </p>

                  </div>

                  <p className="text-sm text-zinc-200 whitespace-pre-wrap break-words leading-relaxed mt-4">
                    {response.message ||
                      "No message submitted."}
                  </p>
                </div>

              </section>
            );
          })}

        </div>
      )}
    </>
  );
}

export default function EndingAdminPage() {
  return (
    <AdminGuard>
      <EndingContent />
    </AdminGuard>
  );
}