import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, locales } from "./app/dictionary";

// Paths without a locale prefix redirect to /{locale}/..., picked from Accept-Language.
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) {
    // Lets global-not-found (which gets no params) know the locale.
    const h = new Headers(request.headers);
    h.set("x-pathname", pathname);
    return NextResponse.next({ request: { headers: h } });
  }

  const preferred = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((tag) => tag.trim().split(/[-;]/)[0].toLowerCase())
    .find(hasLocale);
  request.nextUrl.pathname = `/${preferred ?? defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

// Skip _next, api and anything with a file extension (robots.txt, sitemap.xml, images, icon.svg).
export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
