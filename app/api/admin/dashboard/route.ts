import { NextResponse } from "next/server";

import { getAdminSession } from "@/lib/admin-auth";
import { getAdminDb } from "@/lib/firebase-admin";

const headers = {
  "Cache-Control": "no-store",
};

export async function GET() {
  try {
    const session = await getAdminSession();

    if (!session) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401, headers }
      );
    }

    const db = getAdminDb();

    /* Fetch dashboard data */

    const [submissionsSnapshot, audioSnapshot] =
      await Promise.all([
        db
          .collection("submissions")
          .orderBy("submittedAt", "desc")
          .limit(50)
          .get(),

        db
          .collection("audioProgress")
          .orderBy("updatedAt", "desc")
          .limit(1)
          .get(),
      ]);

    /* Submitted responses */

    const submissions = submissionsSnapshot.docs.map(
      (doc) => {
        const data = doc.data();

        return {
          id: doc.id,

          totalAnswers:
            Array.isArray(data.responses)
              ? data.responses.length
              : 0,

          submittedAt:
            data.submittedAt?.toDate().toISOString() ||
            null,
        };
      }
    );

    const totalSubmissions = submissions.length;

    const totalAnswers = submissions.reduce(
      (total, submission) =>
        total + submission.totalAnswers,
      0
    );

    /* Latest shared audio progress */

    const audioDocument = audioSnapshot.empty
      ? null
      : audioSnapshot.docs[0];

    const audioData = audioDocument?.data();

    const audio = audioData
      ? {
          currentTime: audioData.currentTime ?? 0,
          duration: audioData.duration ?? 0,
          percentage: audioData.percentage ?? 0,
          completed: audioData.completed ?? false,
          status: audioData.status ?? "paused",

          updatedAt:
            audioData.updatedAt
              ?.toDate()
              .toISOString() || null,
        }
      : null;

    /* Recent shared activity */

    const activities = submissions
      .filter((submission) => submission.submittedAt)
      .map((submission) => ({
        id: submission.id,
        title: "Answers submitted",

        description:
          `${submission.totalAnswers} answers received`,

        timestamp: submission.submittedAt!,
      }));

    if (audio?.updatedAt) {
      activities.push({
        id: `audio-${audioDocument?.id}`,

        title: audio.completed
          ? "Audio completion reported"
          : "Audio progress shared",

        description:
          `${audio.percentage.toFixed(1)}% playback position`,

        timestamp: audio.updatedAt,
      });
    }

    activities.sort(
      (first, second) =>
        new Date(second.timestamp).getTime() -
        new Date(first.timestamp).getTime()
    );

    return NextResponse.json(
      {
        success: true,

        data: {
          totalSubmissions,
          totalAnswers,
          audio,
          activities: activities.slice(0, 15),

          fetchedAt: new Date().toISOString(),
        },
      },
      { headers }
    );
  } catch (error) {
    console.error("Dashboard API error:", error);

    return NextResponse.json(
      {
        error: "Unable to load dashboard.",
      },
      {
        status: 500,
        headers,
      }
    );
  }
}