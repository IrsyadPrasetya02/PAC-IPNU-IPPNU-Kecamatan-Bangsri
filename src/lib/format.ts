const BULAN_PENDEK = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des",
];

const BULAN_PANJANG = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

/**
 * Format tanggal ISO (YYYY-MM-DD atau timestamptz) ke Bahasa Indonesia
 * contoh: "2026-12-12" -> "12 Desember 2026" (long) atau "12 Des 2026" (short)
 */
export function formatTanggalIndo(
  dateStr: string | null | undefined,
  style: "short" | "long" = "short"
): string {
  if (!dateStr) return "";
  const clean = dateStr.includes("T") ? dateStr.split("T")[0] : dateStr;
  const parts = clean.split("-").map(Number);
  if (parts.length === 3 && !parts.some(Number.isNaN)) {
    const [year, month, day] = parts;
    const namaBulan =
      style === "long" ? BULAN_PANJANG[month - 1] : BULAN_PENDEK[month - 1];
    if (namaBulan) {
      return `${day} ${namaBulan} ${year}`;
    }
  }

  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  const day = parsed.getUTCDate();
  const month = parsed.getUTCMonth();
  const year = parsed.getUTCFullYear();
  const namaBulan = style === "long" ? BULAN_PANJANG[month] : BULAN_PENDEK[month];
  return `${day} ${namaBulan} ${year}`;
}

export function getNamaBulanTahun(year: number, monthIndex0: number): string {
  return `${BULAN_PANJANG[monthIndex0]} ${year}`;
}

/**
 * Menghapus tag HTML dari hasil Rich Text Editor (Tiptap/Quill) dan memotong ringkasan.
 */
export function createExcerpt(htmlOrText: string, maxLength = 135): string {
  const plain = htmlOrText
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= maxLength) return plain;
  return `${plain.slice(0, maxLength).trimEnd()}…`;
}

/**
 * Menghitung estimasi waktu baca artikel (rata-rata 180 kata/menit).
 */
export function estimateReadingMinutes(htmlOrText: string): number {
  const words = htmlOrText
    .replace(/<[^>]+>/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

