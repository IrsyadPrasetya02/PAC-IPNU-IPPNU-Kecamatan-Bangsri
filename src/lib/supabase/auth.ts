import { redirect } from "next/navigation";
import { connection } from "next/server";
import { createAdminServerSupabase } from "./server";
export { sanitizeAdminRedirectPath } from "./client";

export interface AdminUser {
  id: string;
  email: string;
  lastSignInAt: string | null;
}

/**
 * Membaca sesi admin aktif secara aman di sisi server melalui validasi token ke Supabase Auth.
 */
export async function getAdminUser(): Promise<AdminUser | null> {
  await connection();
  const supabase = await createAdminServerSupabase();
  if (!supabase) {
    return null;
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) {
    return null;
  }

  return {
    id: user.id,
    email: user.email,
    lastSignInAt: user.last_sign_in_at ?? null,
  };
}

/**
 * Guard Data Access Layer (DAL) untuk Server Components & Server Actions pada modul /admin.
 * Otomatis mengarahkan ke /admin/login apabila sesi tidak valid.
 */
export async function requireAdminUser(): Promise<AdminUser> {
  const user = await getAdminUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}
