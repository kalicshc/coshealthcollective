import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

/**
 * The practice is permanently closed. Only the closing page and legal pages
 * stay up; every other page (including printed QR short links) goes to "/",
 * and every form/chatbot endpoint is off.
 */
const OPEN_PATHS = new Set(["/", "/privacy-policy", "/hipaa-notice", "/terms-of-service"]);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname === "/api" || pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Colorado Springs Health Collective has closed." }, { status: 410 });
  }
  if (OPEN_PATHS.has(pathname)) return NextResponse.next();
  // Temporary (307) so browsers don't cache it forever.
  return NextResponse.redirect(new URL("/", request.url), 307);
}

export const config = {
  // API routes always; otherwise skip Next/Vercel internals and static files.
  matcher: ["/api/:path*", "/((?!_next/|_vercel/|.*\\.[^/]+$).*)"],
};
