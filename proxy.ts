import { QUARANTINED_JOB_SLUGS } from "@/lib/job-publication";
import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";
import { createServerClient } from "@supabase/ssr";

// Defence-in-depth auth guards: the pages under /admin, /employer and
// /account already guard themselves, but the proxy must not let an
// anonymous request reach them at all.
const PROTECTED_PREFIXES = ["/admin", "/employer", "/account"];

export async function proxy(request: NextRequest) {
 const parts = request.nextUrl.pathname.split("/").filter(Boolean);
 if (parts.length === 2 && parts[0] === "jobs" && QUARANTINED_JOB_SLUGS.has(parts[1])) {
  return new NextResponse("This test vacancy is no longer available.", { status: 410, headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow" } });
 }
 const pathname = request.nextUrl.pathname;
 if (PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(prefix + "/"))) {
  const supabase = createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!, {
   cookies: { getAll() { return request.cookies.getAll(); }, setAll() {} },
  });
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
   const loginUrl = request.nextUrl.clone();
   loginUrl.pathname = "/login";
   loginUrl.searchParams.set("next", pathname);
   return NextResponse.redirect(loginUrl);
  }
 }
 return await updateSession(request);
}

export const config = {
 matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).* )"],
};
