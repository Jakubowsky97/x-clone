// middleware.ts
import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAuth = !!token;
    const isAuthPage = req.nextUrl.pathname.startsWith("/flow");
    const isHomePage = req.nextUrl.pathname === "/";

    // ⭐ Logika 1: Jeśli użytkownik jest zalogowany i próbuje wejść na /flow/signin
    if ((isAuthPage || isHomePage) && isAuth) {
      return NextResponse.redirect(new URL("/home", req.url));
    }

    // ⭐ Logika 2: Jeśli użytkownik NIE jest zalogowany i próbuje wejść na chronione strony
    if (!isAuthPage && !isHomePage && !isAuth) {
      let from = req.nextUrl.pathname;
      if (req.nextUrl.search) {
        from += req.nextUrl.search;
      }

      return NextResponse.redirect(
        new URL(`/flow/signin?from=${encodeURIComponent(from)}`, req.url)
      );
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: () => true, // Obsługujemy auth w middleware function
    },
  }
);

export const config = {
  matcher: [
    /*
     * Dopasuj wszystkie ścieżki oprócz:
     * - api (API routes - mają własną auth)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico
     * - pliki .png, .jpg, .svg
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|gif|svg)$).*)",
  ],
};