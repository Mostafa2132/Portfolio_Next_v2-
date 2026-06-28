import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin-session";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;

  if (!token) {
    return NextResponse.json({ user: null });
  }

  const session = verifySessionToken(token);
  if (!session.valid || !session.email) {
    return NextResponse.json({ user: null });
  }

  return NextResponse.json({ user: { email: session.email } });
}
