"use server";

import { redirect } from "next/navigation";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { sanitizeAdminRedirectPath } from "@/lib/supabase/auth";
import { createAdminServerSupabase } from "@/lib/supabase/server";

export interface LoginFormState {
  error?: string;
  email?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mapSupabaseAuthError(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes("invalid login credentials")) {
    return "Email atau kata sandi tidak sesuai. Silakan periksa kembali akun pengurus Anda.";
  }
  if (lower.includes("email not confirmed")) {
    return "Email akun ini belum dikonfirmasi di Supabase Auth.";
  }
  if (lower.includes("rate limit") || lower.includes("too many requests")) {
    return "Terlalu banyak percobaan masuk. Silakan tunggu beberapa saat lalu coba kembali.";
  }
  return "Gagal memproses autentikasi ke server. Pastikan koneksi dan konfigurasi Supabase aktif.";
}

export async function loginAdminAction(
  _prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  const rawEmail = formData.get("email");
  const rawPassword = formData.get("password");
  const rawNext = formData.get("next");

  const email = typeof rawEmail === "string" ? rawEmail.trim() : "";
  const password = typeof rawPassword === "string" ? rawPassword : "";
  const nextPath = sanitizeAdminRedirectPath(
    typeof rawNext === "string" ? rawNext : null
  );

  if (!email) {
    return {
      error: "Mohon masukkan alamat email pengurus.",
      email,
    };
  }

  if (!EMAIL_REGEX.test(email)) {
    return {
      error: "Format alamat email belum valid.",
      email,
    };
  }

  if (!password) {
    return {
      error: "Mohon masukkan kata sandi.",
      email,
    };
  }

  if (!isSupabaseConfigured()) {
    return {
      error:
        "Kredensial Supabase belum dikonfigurasi. Salin .env.example menjadi .env.local lalu isi NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY.",
      email,
    };
  }

  const supabase = await createAdminServerSupabase();
  if (!supabase) {
    return {
      error: "Layanan autentikasi belum tersedia. Periksa konfigurasi environment aplikasi.",
      email,
    };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      error: mapSupabaseAuthError(error.message),
      email,
    };
  }

  redirect(nextPath);
}

export async function logoutAdminAction(): Promise<void> {
  const supabase = await createAdminServerSupabase();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

