import { MessagesSquare } from "lucide-react";
import { redirect } from "next/navigation";

import AdminGuard from "@/components/admin/AdminGuard";
import AdminHeader from "@/components/admin/AdminHeader";
import ResponseCard from "@/components/admin/ResponseCard";

import { getAdminDb } from "@/lib/firebase-admin";
import { getAdminSession } from "@/lib/admin-auth";

interface SubmittedResponse {
  questionId: string;
  question: string;
  answer: string;
  type: string;
}

async function ResponsesContent() {
  // Verify authentication before accessing Firestore.

  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  const db = getAdminDb();

  const snapshot = await db
    .collection("submissions")
    .orderBy("submittedAt", "desc")
    .limit(50)
    .get();

  const submissions = snapshot.docs.map((doc) => {
    const data = doc.data();

    return {
      id: doc.id,

      responses:
        (data.responses || []) as SubmittedResponse[],

      submittedAt:
        data.submittedAt?.toDate().toISOString() || "",
    };
  });

  return (
    <>
      <AdminHeader
        title="Responses"
        description="View submitted answers from the December experience."
      />

      {/* Summary cards */}

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="rounded-xl border border-zinc-800 bg-[#18191d] p-5">
          <p className="text-xs text-zinc-400">
            Total loaded submissions
          </p>

          <h2 className="text-3xl font-semibold mt-3">
            {submissions.length}
          </h2>
        </div>

        <div className="rounded-xl border border-zinc-800 bg-[#18191d] p-5">
          <p className="text-xs text-zinc-400">
            Total loaded answers
          </p>

          <h2 className="text-3xl font-semibold mt-3">
            {submissions.reduce(
              (total, submission) =>
                total + submission.responses.length,
              0
            )}
          </h2>
        </div>
      </div>

      {/* Empty state */}

      {submissions.length === 0 ? (
        <div className="min-h-[350px] flex flex-col items-center justify-center text-center rounded-xl border border-zinc-800 bg-[#18191d] p-6">

          <div className="p-5 bg-zinc-800 rounded-full">
            <MessagesSquare
              size={30}
              className="text-zinc-500"
            />
          </div>

          <h2 className="font-medium mt-5">
            No responses yet
          </h2>

          <p className="text-sm text-zinc-500 max-w-sm mt-2">
            Submitted answers will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {submissions.map((submission) => (
            <section key={submission.id}>

              {/* Submission heading */}

              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">

                <h2 className="text-lg font-medium">
                  Response submission
                </h2>

                <p className="text-xs text-zinc-500">
                  {submission.submittedAt
                    ? new Date(
                        submission.submittedAt
                      ).toLocaleString("en-IN", {
                        timeZone: "Asia/Kolkata",
                      })
                    : "Timestamp unavailable"}
                </p>
              </div>

              {/* Submitted answers */}

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {submission.responses.map(
                  (response, index) => (
                    <ResponseCard
                      key={response.questionId}
                      question={response.question}
                      answer={response.answer}
                      questionNumber={index + 1}
                      timestamp={submission.submittedAt}
                    />
                  )
                )}
              </div>

            </section>
          ))}
        </div>
      )}
    </>
  );
}

export default function ResponsesPage() {
  return (
    <AdminGuard>
      <ResponsesContent />
    </AdminGuard>
  );
}