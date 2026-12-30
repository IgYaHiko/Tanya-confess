import {
  NextRequest,
  NextResponse,
} from "next/server";

import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase-admin";

const allowedStatuses = [
  "playing",
  "paused",
  "completed",
];

export async function POST(request: NextRequest) {
  try {
    const origin = request.headers.get("origin");

    if (
      !process.env.ADMIN_ALLOWED_ORIGIN ||
      origin !== process.env.ADMIN_ALLOWED_ORIGIN
    ) {
      return NextResponse.json(
        { error: "Forbidden request." },
        { status: 403 }
      );
    }

    const body = await request.json().catch(() => null);

    if (!body || body.shareProgress !== true) {
      return NextResponse.json(
        { error: "Progress sharing is not enabled." },
        { status: 400 }
      );
    }

    const {
      sessionId,
      currentTime,
      duration,
      status,
    } = body;

    /* Validate the sharing session */

    if (
      typeof sessionId !== "string" ||
      !/^[a-f0-9-]{36}$/i.test(sessionId)
    ) {
      return NextResponse.json(
        { error: "Invalid session." },
        { status: 400 }
      );
    }

    /* Validate playback data */

    if (
      typeof currentTime !== "number" ||
      typeof duration !== "number" ||
      !Number.isFinite(currentTime) ||
      !Number.isFinite(duration) ||
      currentTime < 0 ||
      duration <= 0 ||
      duration > 86400 ||
      currentTime > duration + 1 ||
      !allowedStatuses.includes(status)
    ) {
      return NextResponse.json(
        { error: "Invalid playback data." },
        { status: 400 }
      );
    }

    const safeTime = Math.min(
      currentTime,
      duration
    );

    const percentage = Math.min(
      100,
      (safeTime / duration) * 100
    );

    /* Save to Firestore */

    const db = getAdminDb();

    const progressRef = db
      .collection("audioProgress")
      .doc(sessionId);

    await progressRef.set(
      {
        currentTime: safeTime,
        duration,
        percentage,
        status,
        completed: status === "completed",
        updatedAt: FieldValue.serverTimestamp(),
      },
      {
        merge: true,
      }
    );

    return NextResponse.json(
      {
        success: true,
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error(
      "Audio progress submission failed:",
      error
    );

    return NextResponse.json(
      {
        error: "Unable to save audio progress.",
      },
      {
        status: 500,
      }
    );
  }
}