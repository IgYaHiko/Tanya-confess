import { NextResponse } from "next/server";

import { FieldValue } from "firebase-admin/firestore";

import { getAdminDb } from "@/lib/firebase-admin";

export async function GET() {
  // Disable testing endpoint in production
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json(
      { error: "Not found" },
      { status: 404 }
    );
  }

  try {
    const db = getAdminDb();

    const testRef = db
      .collection("system")
      .doc("connection-test");

    // Test database write
    await testRef.set({
      project: "Before December Ends",
      status: "connected",
      timestamp: FieldValue.serverTimestamp(),
    });

    // Test database read
    const snapshot = await testRef.get();

    return NextResponse.json({
      success: true,
      message: "Firebase connected successfully!",
      data: snapshot.data(),
    });
  } catch (error) {
    console.error(
      "Firebase connection error:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Firebase connection failed.",
      },
      { status: 500 }
    );
  }
}