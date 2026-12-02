import Image from "next/image";
import { SectionHeader } from "@/components/layout/section-header";

interface TentangSectionProps {
  tentangKami: string;
  showHeader?: boolean;
}

/**
 * SECTION 02: Tentang PAC IPNU IPPNU Kecamatan Bangsri
 * Layout 2 Kolom:
 * - Kiri: Header Tentang Kami (opsional jika sudah ditampilkan terpusat di atas) + Headline Aswaja + 1 Paragraf Profil
 * - Kanan: Concentric Orbital Rings + 3 Kartu Foto Berlapis (skala proporsional responsif)
 */
export function TentangSection({
  tentangKami,
  showHeader = true,
}: TentangSectionProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-9 items-center">
      {/* Kolom Kiri: Profil Organisasi */}
      <div className="lg:col-span-6 space-y-5">
        {showHeader ? (
          <SectionHeader word1="Tentang" word2="Kami" highlightOn="first" />
        ) : null}

        <h2 className="text-2xl sm:text-[32px] font-extrabold tracking-[-0.02em] leading-[1.2] text-forest-950">
          Membangun <span className="text-emerald-600">generasi pelajar</span>{" "}
          yang berkarakter Aswaja, unggul dalam literasi digital, dan{" "}
          <span className="text-emerald-800">berdampak nyata</span>.
        </h2>

        <p className="text-sm sm:text-[15px] text-ink-muted leading-[1.68]">
          {tentangKami}
        </p>
      </div>

      {/* Kolom Kanan: Layered 3-Photo Orbital Visuals */}
      <div className="lg:col-span-6 flex items-center justify-center">
        <div className="relative w-full max-w-[564px] aspect-[564/426] select-none">
          {/* Ambient Emerald Radial Glow */}
          <div className="absolute inset-[0%_7%] rounded-full bg-[radial-gradient(circle,rgba(28,135,93,0.14)_0%,rgba(234,179,8,0.05)_50%,transparent_75%)] pointer-events-none" />

          {/* Concentric Orbital Rings */}
          <div className="absolute left-[14.5%] top-[3%] w-[71%] aspect-square rounded-full border border-emerald-600/20 pointer-events-none" />
          <div className="absolute left-[23.8%] top-[15.2%] w-[52.5%] aspect-square rounded-full border border-emerald-600/28 bg-emerald-600/[0.04] pointer-events-none" />

          {/* Kartu Foto 2 (Kanan Atas — Diklatama X) */}
          <div className="absolute left-[38.6%] top-[8.4%] w-[58.8%] h-[48.8%] z-10 bg-surface rounded-[18px] sm:rounded-[20px] p-1.5 shadow-[var(--shadow-card)] border border-white hover:-translate-y-1 transition-transform duration-300">
            <div className="relative w-full h-full rounded-[13px] sm:rounded-[15px] overflow-hidden">
              <Image
                src="/images/diklatama.webp"
                alt="Diklatama X PAC Bangsri"
                fill
                sizes="(max-width: 768px) 58vw, 330px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#061A15]/88 to-transparent flex items-end justify-end p-2.5 sm:p-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500" />
                  Diklatama X
                </span>
              </div>
            </div>
          </div>

          {/* Kartu Foto 3 (Tengah Bawah — Sinergi antar Kader) */}
          <div className="absolute left-[14.2%] top-[44.1%] w-[59.2%] h-[49.8%] z-20 bg-surface rounded-[18px] sm:rounded-[20px] p-1.5 shadow-[var(--shadow-float)] border border-white hover:-translate-y-1 transition-transform duration-300">
            <div className="relative w-full h-full rounded-[13px] sm:rounded-[15px] overflow-hidden">
              <Image
                src="/images/sinergi-kader.webp"
                alt="Sinergi antar Kader PAC IPNU IPPNU Bangsri"
                fill
                sizes="(max-width: 768px) 58vw, 334px"
                className="object-cover object-[center_65%]"
              />
              <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#061A15]/90 to-transparent flex items-end justify-start p-2.5 sm:p-3">
                <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-white">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Sinergi antar Kader
                </span>
              </div>
            </div>
          </div>

          {/* Kartu Foto 1 (Mengambang Kiri Atas — Upgrading Pleno) */}
          <div className="absolute left-[6%] top-[1.8%] w-[33.7%] h-[52.1%] z-30 bg-white/96 rounded-[18px] sm:rounded-[20px] p-1.5 shadow-[var(--shadow-float)] border border-white flex flex-col justify-between hover:-translate-y-1 transition-transform duration-300">
            <div className="relative w-full h-[82%] rounded-[12px] sm:rounded-[14px] overflow-hidden">
              <Image
                src="/images/upgrading-pleno.webp"
                alt="Upgrading Pleno PAC IPNU IPPNU Bangsri"
                fill
                sizes="(max-width: 768px) 34vw, 190px"
                className="object-cover object-top"
              />
            </div>
            <div className="px-1.5 py-1 flex items-center">
              <span className="text-[10px] sm:text-[11px] font-bold text-forest-950 truncate">
                Upgrading Pleno
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

