import { NextRequest, NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase-admin";
import { questions } from "@/data/questions";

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

    if (
      !body ||
      !body.answers ||
      typeof body.answers !== "object" ||
      Array.isArray(body.answers) ||
      body.shareAnswers !== true
    ) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const responses = [];

    for (const question of questions) {
      const answer = body.answers[question.id];

      if (
        answer === undefined ||
        answer === ""
      ) {
        if (question.required) {
          return NextResponse.json(
            { error: "Complete the required questions." },
            { status: 400 }
          );
        }

        continue;
      }

      if (
        typeof answer !== "string" ||
        answer.length > 500
      ) {
        return NextResponse.json(
          { error: "Invalid answer." },
          { status: 400 }
        );
      }

      if (
        question.options &&
        !question.options.includes(answer)
      ) {
        return NextResponse.json(
          { error: "Invalid option." },
          { status: 400 }
        );
      }

      responses.push({
        questionId: question.id,
        question: question.title,
        answer: answer.trim(),
        type: question.type,
      });
    }

    const db = getAdminDb();

    const submissionRef = await db
      .collection("submissions")
      .add({
        responses,
        totalAnswers: responses.length,
        submittedAt: FieldValue.serverTimestamp(),
      });

    return NextResponse.json(
      {
        success: true,
        submissionId: submissionRef.id,
      },
      {
        status: 201,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Response submission failed:", error);

    return NextResponse.json(
      { error: "Unable to save responses." },
      { status: 500 }
    );
  }
}