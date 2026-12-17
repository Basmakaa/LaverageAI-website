import { NextResponse, type NextRequest } from "next/server";

import { SOLSTICE_COOKIE, solsticePassword, solsticeToken } from "@/lib/solstice-access";

// Locks the Solstice Pilates audit (public/solstice) behind a password.
// With no password variable set, the page stays locked for everyone.
export async function middleware(request: NextRequest) {
  const password = solsticePassword();
  const cookie = request.cookies.get(SOLSTICE_COOKIE)?.value;

  if (password && cookie && cookie === (await solsticeToken(password))) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/solstice-access";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/solstice", "/solstice/:path*"],
};
