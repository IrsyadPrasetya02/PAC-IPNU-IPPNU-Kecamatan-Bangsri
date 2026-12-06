import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { isSupabaseConfigured, sanitizeAdminRedirectPath } from "./client";

function copyCookies(source: NextResponse, target: NextResponse) {
  source.cookies.getAll().forEach((cookie) => {
    target.cookies.set(cookie);
  });
}

function buildLoginRedirectUrl(request: NextRequest): URL {
  const loginUrl = request.nextUrl.clone();
  const requestedPath = `${request.nextUrl.pathname}${request.nextUrl.search}`;
  loginUrl.pathname = "/admin/login";
  loginUrl.search = "";

  if (
    request.nextUrl.pathname !== "/admin" &&
    request.nextUrl.pathname.startsWith("/admin/")
  ) {
    loginUrl.searchParams.set("next", requestedPath);
  }

  return loginUrl;
}

/**
 * Menyegarkan sesi Supabase Auth pada cookie serta melindungi seluruh rute /admin/*.
 * - Pengunjung belum login yang mengakses /admin/* -> diarahkan ke /admin/login
 * - Pengurus sudah login yang membuka /admin/login -> diarahkan ke /admin
 */
export async function updateAdminSession(
  request: NextRequest
): Promise<NextResponse> {
  const pathname = request.nextUrl.pathname;
  const isLoginRoute =
    pathname === "/admin/login" || pathname === "/admin/login/";

  // Jika kredensial Supabase belum dikonfigurasi, tetap kunci seluruh rute /admin/* kecuali /admin/login
  if (!isSupabaseConfigured()) {
    if (!isLoginRoute) {
      return NextResponse.redirect(buildLoginRedirectUrl(request));
    }
    return NextResponse.next({ request });
  }

  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Gunakan auth.getUser() (bukan getSession) agar token selalu diverifikasi ulang ke server Supabase Auth
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && !isLoginRoute) {
    const redirectResponse = NextResponse.redirect(
      buildLoginRedirectUrl(request)
    );
    copyCookies(supabaseResponse, redirectResponse);
    return redirectResponse;
  }

  if (user && isLoginRoute) {
    const targetPath = sanitizeAdminRedirectPath(
      request.nextUrl.searchParams.get("next")
    );
    const dashboardUrl = new URL(targetPath, request.url);
    const redirectResponse = NextResponse.redirect(dashboardUrl);
    copyCookies(supabaseResponse, redirectResponse);
    return redirectResponse;
  }

  return supabaseResponse;
}
