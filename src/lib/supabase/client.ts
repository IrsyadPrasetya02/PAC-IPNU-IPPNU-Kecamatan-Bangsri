import { createBrowserClient } from "@supabase/ssr";

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(
    url &&
      key &&
      url.startsWith("http") &&
      !url.includes("YOUR_PROJECT_ID") &&
      !key.includes("YOUR_SUPABASE")
  );
}

export function createClient() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

/**
 * Menormalkan path tujuan redirect pasca-login agar selalu aman di dalam ruang /admin
 * dan mencegah celah open-redirect (aman dipakai di Client, Server, maupun Proxy).
 */
export function sanitizeAdminRedirectPath(rawPath?: string | null): string {
  if (!rawPath || typeof rawPath !== "string") {
    return "/admin";
  }

  const trimmed = rawPath.trim();
  if (
    !trimmed.startsWith("/admin") ||
    trimmed.startsWith("//") ||
    trimmed.startsWith("/admin/login")
  ) {
    return "/admin";
  }

  return trimmed;
}

