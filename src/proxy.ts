import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";

import { ADMIN_COOKIE, getAdminSessionToken } from "@/lib/admin-auth";
import { routing } from "../i18n/routing";

const intlMiddleware = createMiddleware(routing);

function getLocaleFromPath(pathname: string) {
  const segment = pathname.split("/").filter(Boolean)[0];
  if (segment && routing.locales.includes(segment as "en" | "fa")) {
    return segment;
  }
  return routing.defaultLocale;
}

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.includes("/hanieh-manager");
  const isLoginRoute = pathname.includes("/hanieh-manager/login");

  if (isAdminRoute && !isLoginRoute) {
    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    if (token !== getAdminSessionToken()) {
      const locale = getLocaleFromPath(pathname);
      const loginUrl = new URL(`/${locale}/hanieh-manager/login`, request.url);
      loginUrl.searchParams.set("next", pathname);
      return NextResponse.redirect(loginUrl);
    }
  }

  if (isLoginRoute) {
    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    if (token === getAdminSessionToken()) {
      const locale = getLocaleFromPath(pathname);
      return NextResponse.redirect(
        new URL(`/${locale}/hanieh-manager`, request.url),
      );
    }
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
