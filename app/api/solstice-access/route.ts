import { NextResponse } from "next/server";

import { SOLSTICE_COOKIE, SOLSTICE_MAX_AGE, solsticePassword, solsticeToken } from "@/lib/solstice-access";

export async function POST(request: Request) {
  const password = solsticePassword();
  const form = await request.formData().catch(() => null);
  const attempt = String(form?.get("password") ?? "");

  const ok =
    Boolean(password) &&
    attempt.length > 0 &&
    (await solsticeToken(attempt)) === (await solsticeToken(password as string));

  if (!ok) {
    return NextResponse.redirect(new URL("/solstice-access?error=1", request.url), 303);
  }

  const response = NextResponse.redirect(new URL("/solstice", request.url), 303);
  response.cookies.set(SOLSTICE_COOKIE, await solsticeToken(password as string), {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: SOLSTICE_MAX_AGE,
  });
  return response;
}
