import "server-only";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import {
  createHash,
  timingSafeEqual,
} from "node:crypto";

export const ADMIN_COOKIE = "december-admin-session";

export const SESSION_DURATION = 60 * 60 * 8;

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("Invalid admin session secret.");
  }

  return new TextEncoder().encode(secret);
}

/* Constant-length credential comparison */

function safeCompare(first: string, second: string) {
  const firstHash = createHash("sha256")
    .update(first)
    .digest();

  const secondHash = createHash("sha256")
    .update(second)
    .digest();

  return timingSafeEqual(firstHash, secondHash);
}

/* Validate login credentials */

export function validateCredentials(
  username: string,
  password: string
) {
  const adminUsername = process.env.ADMIN_USERNAME;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminUsername || !adminPassword) {
    throw new Error("Admin credentials are missing.");
  }

  const validUsername = safeCompare(
    username,
    adminUsername
  );

  const validPassword = safeCompare(
    password,
    adminPassword
  );

  return validUsername && validPassword;
}

/* Create signed session */

export async function createAdminSession() {
  return new SignJWT({
    role: "admin",
  })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject("admin")
    .setIssuer("december-admin")
    .setAudience("december-dashboard")
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(getSecret());
}

/* Verify signed session */

export async function verifyAdminSession(
  token: string
) {
  try {
    const { payload } = await jwtVerify(
      token,
      getSecret(),
      {
        algorithms: ["HS256"],
        issuer: "december-admin",
        audience: "december-dashboard",
      }
    );

    if (
      payload.role !== "admin" ||
      payload.sub !== "admin"
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

/* Read current session */

export async function getAdminSession() {
  const cookieStore = await cookies();

  const token = cookieStore.get(ADMIN_COOKIE)?.value;

  if (!token) {
    return null;
  }

  return verifyAdminSession(token);
}