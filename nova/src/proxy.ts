import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/ja" || request.nextUrl.pathname.startsWith("/ja/")) {
    const url = request.nextUrl.clone();
    url.pathname = url.pathname.replace(/^\/ja(?=\/|$)/, "/jp");
    return NextResponse.redirect(url, 308);
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
