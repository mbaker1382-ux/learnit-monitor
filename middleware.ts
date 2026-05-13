import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const pathname = request.nextUrl.pathname;

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/dashboard/admin", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/", "/dashboard/:path*", "/reports/:path*", "/admin/:path*"]
};
