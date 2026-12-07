import { timingSafeEqual } from "crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createPublicSupabase } from "@/lib/supabase/server";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

function isSecretValid(provided: string | null, expected: string): boolean {
  if (!provided) return false;
  const providedBuf = Buffer.from(provided);
  const expectedBuf = Buffer.from(expected);
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(providedBuf, expectedBuf);
}

function extractRequestSecret(request: NextRequest): string | null {
  const fromQuery = request.nextUrl.searchParams.get("secret");
  if (fromQuery) return fromQuery;

  const fromHeader = request.headers.get("x-keep-alive-secret");
  if (fromHeader) return fromHeader;

  const authHeader = request.headers.get("authorization");
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    return authHeader.slice(7).trim();
  }

  return null;
}

/**
 * GET /api/keep-alive
 * Mekanisme Anti-Pause Supabase Free Tier sesuai PRD Bagian 7.2.
 * Menjalankan query ringan `SELECT id FROM site_settings LIMIT 1`
 * untuk dipanggil berkala setiap 3 hari sekali via cron-job.org.
 */
export async function GET(request: NextRequest) {
  const expectedSecret = process.env.KEEP_ALIVE_SECRET?.trim();
  const secretRequired =
    Boolean(expectedSecret) &&
    !expectedSecret!.includes("GANTI_DENGAN_KODE_RAHASIA");

  if (secretRequired) {
    const provided = extractRequestSecret(request);
    if (!isSecretValid(provided, expectedSecret!)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Unauthorized: parameter secret tidak valid atau tidak disertakan.",
        },
        { status: 401, headers: NO_STORE_HEADERS }
      );
    }
  }

  const supabase = createPublicSupabase();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error: "Konfigurasi Supabase belum aktif di environment server.",
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  const startedAt = performance.now();
  const { data, error } = await supabase
    .from("site_settings")
    .select("id")
    .limit(1);
  const latencyMs = Math.round(performance.now() - startedAt);

  if (error) {
    return NextResponse.json(
      {
        ok: false,
        service: "supabase-keep-alive",
        error: error.message,
        latencyMs,
        timestamp: new Date().toISOString(),
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  return NextResponse.json(
    {
      ok: true,
      service: "supabase-keep-alive",
      rowFound: Array.isArray(data) && data.length > 0,
      latencyMs,
      timestamp: new Date().toISOString(),
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

