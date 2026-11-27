import { NextResponse, type NextRequest } from "next/server";
import { isConditionSlug } from "@/content/conditions/slugs";

/**
 * Unknown condition pages get a real 404 status. With Cache Components the page
 * shell streams first, so `notFound()` alone would show the 404 page with a 200.
 */
export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2] ?? "";
  if (!isConditionSlug(slug)) {
    return NextResponse.rewrite(new URL("/not-found", request.url), { status: 404 });
  }
}

export const config = {
  matcher: "/mental-health/:condition",
};
