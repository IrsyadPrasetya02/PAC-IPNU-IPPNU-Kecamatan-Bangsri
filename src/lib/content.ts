/**
 * Utilitas pembuatan slug URL-friendly & sanitasi HTML aman untuk konten Rich Text Editor
 * (aman digunakan di Client maupun Server).
 */

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Membersihkan HTML dari tag/atribut berbahaya (<script>, <iframe>, event handler on*, javascript:)
 * sekaligus mempertahankan tag semantik untuk kelas .prose-heritage.
 */
export function sanitizeRichHtml(rawHtml: string): string {
  if (!rawHtml) return "";

  return rawHtml
    // Hapus blok berbahaya beserta isinya
    .replace(
      /<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|meta|link)[^>]*>[\s\S]*?<\s*\/\s*\1\s*>/gi,
      ""
    )
    // Hapus self-closing tag berbahaya
    .replace(
      /<\s*(script|style|iframe|object|embed|form|input|button|textarea|select|meta|link)[^>]*\/?>/gi,
      ""
    )
    // Hapus event handler inline seperti onclick=, onerror=, onload=
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    // Cegah skema berbahaya javascript: / vbscript: / data:text/html pada href atau src
    .replace(
      /\s(href|src)\s*=\s*(['"])\s*(javascript:|vbscript:|data:text\/html)[^'"]*\2/gi,
      ' $1="#"'
    )
    .trim();
}

export function stripHtmlToPlain(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

