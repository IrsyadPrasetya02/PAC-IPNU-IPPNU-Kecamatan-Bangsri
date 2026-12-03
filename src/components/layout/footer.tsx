import Link from "next/link";
import type { SiteSettings } from "@/types/database";

interface FooterProps {
  settings: SiteSettings;
}

/**
 * Komponen Global Footer:
 * - Background full-bleed melebar penuh seperti Hero Banner (rounded top, flush edges).
 * - Konten navigasi & kontak tetap berada di dalam container max-w-[75rem].
 * - Watermark monumental 2 baris berukuran besar di belakang konten bawah.
 */
export function Footer({ settings }: FooterProps) {
  const email = settings.contact_email || "pacipnuippnubangsri@gmail.com";
  const whatsappText =
    settings.contact_whatsapp ||
    "+62 812-3456-7890 (IPNU)  •  +62 857-9876-5432 (IPPNU)";
  const address =
    settings.contact_address || "Kecamatan Bangsri, Jepara, Jawa Tengah";

  const waUrl = settings.social_links?.whatsapp || "https://wa.me/6281234567890";
  const igUrl =
    settings.social_links?.instagram || "https://instagram.com/pacipnuippnubangsri";
  const ytUrl = settings.social_links?.youtube || "https://youtube.com";
  const ttUrl = settings.social_links?.tiktok || "https://tiktok.com";

  return (
    <footer
      id="footer-contact"
      className="w-full px-3 sm:px-4 pt-2 scroll-mt-6"
    >
      <div className="footer-glow-card relative w-full mx-auto overflow-hidden rounded-[1.5rem] sm:rounded-[1.625rem] border border-white/12 min-h-[19rem] sm:min-h-[21rem] lg:min-h-[22.5rem] py-8 sm:py-10 lg:py-11 text-white">
        {/* Monumental 2-Line Translucent Watermark ('PAC IPNU IPPNU / KEC. BANGSRI') */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-x-2 sm:inset-x-4 bottom-2 sm:bottom-3 text-center font-bold tracking-[-0.03em] leading-[0.89] text-white/[0.19] whitespace-nowrap"
          style={{ fontSize: "clamp(2.2rem, 10.6vw, 13rem)" }}
        >
          <span className="block">PAC IPNU IPPNU</span>
          <span className="block">KEC. BANGSRI</span>
        </div>

        {/* Konten Footer Terpusat (tidak ikut melebar melewati container utama) */}
        <div className="relative z-10 max-w-[75rem] mx-auto px-5 sm:px-6 lg:px-0 flex flex-col md:flex-row justify-between gap-8">
          {/* Navigasi Cepat */}
          <ul className="space-y-2.5 text-sm sm:text-[0.9375rem] font-medium">
            <li>
              <Link href="/" className="hover:text-gold-400 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/tentang-kami"
                className="hover:text-gold-400 transition-colors"
              >
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link href="/karya" className="hover:text-gold-400 transition-colors">
                Karya
              </Link>
            </li>
            <li>
              <Link href="/kabar" className="hover:text-gold-400 transition-colors">
                Kabar
              </Link>
            </li>
            <li>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-400 transition-colors"
              >
                Contact Us
              </a>
            </li>
          </ul>

          {/* Sosial Media & Contact Person */}
          <div className="md:text-right space-y-4">
            <div className="flex items-center md:justify-end gap-3.5">
              {/* WhatsApp */}
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp PAC IPNU IPPNU Bangsri"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M8.5 8.5c-.3 1 .3 3 1.9 4.6 1.6 1.6 3.6 2.2 4.6 1.9l1.2-1.2-1.9-1.1-.9.8c-1-.5-2.4-1.9-2.9-2.9l.8-.9-1.1-1.9z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href={igUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram PAC IPNU IPPNU Bangsri"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="19" height="19" x="2.5" y="2.5" rx="4.5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href={ytUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube PAC IPNU IPPNU Bangsri"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="13" x="2" y="5.5" rx="2.5" />
                  <polygon points="10 9.5 15.5 12 10 14.5 10 9.5" fill="currentColor" />
                </svg>
              </a>

              {/* TikTok */}
              <a
                href={ttUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok PAC IPNU IPPNU Bangsri"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 3v12.5a3.5 3.5 0 1 1-3.5-3.5" />
                  <path d="M15 3c.6 2.6 2.4 4.4 5 4.8" />
                </svg>
              </a>
            </div>

            <div className="space-y-1.5 text-xs sm:text-[0.8125rem] text-white/90">
              <p>
                E-mail:{" "}
                <a
                  href={`mailto:${email}`}
                  className="hover:text-gold-400 underline-offset-4 hover:underline"
                >
                  {email}
                </a>
              </p>
              <p>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-400 transition-colors"
                >
                  {whatsappText}
                </a>
              </p>
              <p className="text-white/60">{address}</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
