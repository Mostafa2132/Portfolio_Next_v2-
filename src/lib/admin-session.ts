import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE = "admin_session";
export const SESSION_MAX_AGE = 60 * 60 * 24;

export function getAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || "admin@mostafa.dev",
    password: process.env.ADMIN_PASSWORD || "admin123",
    secret: process.env.ADMIN_SECRET || "dev-admin-secret-change-me",
  };
}

export function createSessionToken(email: string): string {
  const { secret } = getAdminCredentials();
  const payload = JSON.stringify({
    email,
    exp: Date.now() + SESSION_MAX_AGE * 1000,
  });
  const sig = createHmac("sha256", secret).update(payload).digest("hex");
  return Buffer.from(`${payload}.${sig}`).toString("base64url");
}

export function verifySessionToken(token: string): { valid: boolean; email?: string } {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const dotIndex = decoded.lastIndexOf(".");
    if (dotIndex === -1) return { valid: false };

    const payload = decoded.slice(0, dotIndex);
    const sig = decoded.slice(dotIndex + 1);
    const { secret } = getAdminCredentials();
    const expected = createHmac("sha256", secret).update(payload).digest("hex");

    if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return { valid: false };
    }

    const data = JSON.parse(payload) as { email: string; exp: number };
    if (!data.email || Date.now() > data.exp) return { valid: false };

    return { valid: true, email: data.email };
  } catch {
    return { valid: false };
  }
}
