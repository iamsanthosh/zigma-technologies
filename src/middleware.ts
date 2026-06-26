import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("zigma_admin_session")?.value;
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return NextResponse.next();
  }

  try {
    await jwtVerify(token ?? "", new TextEncoder().encode(secret));
    return NextResponse.next();
  } catch {
    return NextResponse.redirect(new URL("/admin", request.url));
  }
}

export const config = {
  matcher: ["/admin/dashboard/:path*", "/admin/content/:path*", "/admin/services/:path*", "/admin/projects/:path*", "/admin/testimonials/:path*", "/admin/stats/:path*"],
};
