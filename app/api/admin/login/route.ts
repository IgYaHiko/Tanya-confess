import {
  NextRequest,
  NextResponse,
} from "next/server";

import {
  validateCredentials,
  createAdminSession,
  ADMIN_COOKIE,
  SESSION_DURATION,
} from "@/lib/admin-auth";

export async function POST(request: NextRequest) {
  try {
    // Validate request origin

    const origin = request.headers.get("origin");

    const allowedOrigin =
      process.env.ADMIN_ALLOWED_ORIGIN;

    if (!allowedOrigin) {
      console.error("ADMIN_ALLOWED_ORIGIN is missing");

      return NextResponse.json(
        { error: "Server configuration error." },
        { status: 500 }
      );
    }

    if (origin !== allowedOrigin) {
      console.error("Admin login origin mismatch", {
        origin,
        allowedOrigin,
      });

      return NextResponse.json(
        { error: "Request origin is not allowed." },
        { status: 403 }
      );
    }

    // Parse credentials

    const body = await request.json().catch(() => null);

    if (!body) {
      return NextResponse.json(
        { error: "Invalid request body." },
        { status: 400 }
      );
    }

    const { username, password } = body;

    // Validate input

    if (
      typeof username !== "string" ||
      typeof password !== "string" ||
      !username.trim() ||
      !password ||
      username.length > 100 ||
      password.length > 256
    ) {
      return NextResponse.json(
        { error: "Please enter valid credentials." },
        { status: 400 }
      );
    }

    // Check server configuration

    if (
      !process.env.ADMIN_USERNAME ||
      !process.env.ADMIN_PASSWORD ||
      !process.env.ADMIN_SESSION_SECRET ||
      process.env.ADMIN_SESSION_SECRET.length < 32
    ) {
      console.error(
        "Admin authentication variables are missing or invalid."
      );

      return NextResponse.json(
        { error: "Admin authentication is not configured." },
        { status: 500 }
      );
    }

    // Verify credentials

    const isValid = validateCredentials(
      username.trim(),
      password
    );

    if (!isValid) {
      return NextResponse.json(
        { error: "Incorrect username or password." },
        { status: 401 }
      );
    }

    // Generate session token

    const token = await createAdminSession();

    const response = NextResponse.json({
      success: true,
      message: "Login successful.",
    });

    // Set secure session cookie

    response.cookies.set({
      name: ADMIN_COOKIE,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: SESSION_DURATION,
    });

    response.headers.set(
      "Cache-Control",
      "no-store"
    );

    console.log("Admin login successful");

    return response;
  } catch (error) {
    console.error("Admin login error:", error);

    return NextResponse.json(
      { error: "Internal authentication error." },
      { status: 500 }
    );
  }
}