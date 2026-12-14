import { NextRequest, NextResponse } from "next/server";

const SCANNER_PROBE_PATTERN =
  /^\/(?:\.git|\.env|\.npmrc|\.bash_history|secrets\.json|config\.php|wp-|storage\/logs)|\.(?:sql|bak|tar\.gz|zip)$/i;

function applySecurityHeaders(response: NextResponse): NextResponse {
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );
  return response;
}

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (SCANNER_PROBE_PATTERN.test(pathname)) {
    return applySecurityHeaders(new NextResponse("Not Found", { status: 404 }));
  }

  const response = applySecurityHeaders(NextResponse.next());

  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
    response.headers.set("Cache-Control", "private, no-store");
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
