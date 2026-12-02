import { createServerClient } from "@supabase/ssr";
import { createClient as createStatelessClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";
import { cookies } from "next/headers";
import { isSupabaseConfigured } from "./client";
import { DEFAULT_SITE_SETTINGS, type SiteSettings } from "@/types/database";

/**
 * Stateless Supabase client untuk pembacaan data publik (anon)
 * sehingga kompatibel penuh dengan Next.js 16 cacheComponents tanpa membaca cookies().
 */
export function createPublicSupabase() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  return createStatelessClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}

/**
 * Cookie-aware Supabase client khusus autentikasi & CRUD Admin Panel (/admin).
 */
export async function createAdminServerSupabase() {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Dipanggil dari Server Component
          }
        },
      },
    }
  );
}

export async function getSiteSettings(): Promise<SiteSettings> {
  "use cache";
  cacheLife("minutes");
  cacheTag("site-settings");
  const supabase = createPublicSupabase();
  if (!supabase) {
    return DEFAULT_SITE_SETTINGS;
  }

  const { data, error } = await supabase
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error || !data) {
    return DEFAULT_SITE_SETTINGS;
  }

  return {
    ...DEFAULT_SITE_SETTINGS,
    ...data,
    misi: Array.isArray(data.misi) ? data.misi : DEFAULT_SITE_SETTINGS.misi,
    social_links:
      data.social_links && typeof data.social_links === "object"
        ? data.social_links
        : DEFAULT_SITE_SETTINGS.social_links,
  };
}
