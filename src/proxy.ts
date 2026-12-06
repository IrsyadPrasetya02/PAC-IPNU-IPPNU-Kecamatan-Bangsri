import type { NextRequest } from "next/server";
import { updateAdminSession } from "@/lib/supabase/proxy";

/**
 * Next.js 16 Proxy (pengganti konvensi middleware.ts)
 * Melindungi seluruh rute /admin/* dan menyegarkan sesi Supabase Auth.
 */
export async function proxy(request: NextRequest) {
  return updateAdminSession(request);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};

