import {
  NextRequest,
  NextResponse,
} from "next/server";

import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase-admin";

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

    if (!body || body.shareResponse !== true) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const {
      decision,
      message,
      shareLetterStatus,
      letterOpened,
    } = body;

    if (!["yes", "no", "unsure"].includes(decision)) {
      return NextResponse.json(
        { error: "Invalid decision." },
        { status: 400 }
      );
    }

    if (
      typeof message !== "string" ||
      message.length > 1000
    ) {
      return NextResponse.json(
        { error: "Invalid message." },
        { status: 400 }
      );
    }

    if (
      shareLetterStatus === true &&
      typeof letterOpened !== "boolean"
    ) {
      return NextResponse.json(
        { error: "Invalid letter status." },
        { status: 400 }
      );
    }

    const db = getAdminDb();

    const submission = await db
      .collection("endingResponses")
      .add({
        decision,
        message: message.trim(),

        letterOpened:
          shareLetterStatus === true
            ? letterOpened
            : null,

        submittedAt: FieldValue.serverTimestamp(),
      });

    return NextResponse.json(
      {
        success: true,
        id: submission.id,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Ending submission failed:", error);

    return NextResponse.json(
      { error: "Unable to send response." },
      { status: 500 }
    );
  }
}