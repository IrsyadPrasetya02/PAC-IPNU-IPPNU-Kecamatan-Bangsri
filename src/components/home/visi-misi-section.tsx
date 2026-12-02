interface VisiMisiSectionProps {
  visi: string;
  misi: string[];
}

/**
 * SECTION 03: Visi & Misi Bento Cards
 * Sesuai PRD Bagian 4.1.3 & Rancangan FigCraft (Forest 950 + Emerald 800 + Watermark)
 */
export function VisiMisiSection({ visi, misi }: VisiMisiSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
      {/* Kartu Visi */}
      <div className="md:col-span-5 relative overflow-hidden rounded-[20px] bg-forest-950 text-white p-7 sm:p-8 shadow-[var(--shadow-card)] flex flex-col justify-center">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-3 -bottom-7 text-[6.25rem] sm:text-[7.5rem] font-extrabold italic leading-none text-emerald-600/20"
        >
          VISI
        </span>

        <div className="relative z-10 space-y-4 text-center">
          <h3 className="text-2xl sm:text-[2rem] font-extrabold italic tracking-tight">
            VISI
          </h3>
          <p className="text-sm sm:text-[1rem] font-semibold uppercase leading-[1.6] tracking-wide text-white/95">
            {visi}
          </p>
        </div>
      </div>

      {/* Kartu Misi */}
      <div className="md:col-span-7 relative overflow-hidden rounded-[20px] bg-emerald-800 text-white p-7 sm:p-8 shadow-[var(--shadow-card)] flex flex-col justify-center">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-3 -bottom-7 text-[6.25rem] sm:text-[7.5rem] font-extrabold italic leading-none text-emerald-600/25"
        >
          MISI
        </span>

        <div className="relative z-10 space-y-5">
          <h3 className="text-2xl sm:text-[2rem] font-extrabold italic tracking-tight text-center">
            MISI
          </h3>

          <ol className="space-y-4 text-sm sm:text-base font-bold text-white/90">
            {misi.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3.5">
                <span className="relative inline-flex items-center justify-center w-8 h-7 rounded-lg bg-gold-500 text-forest-950 font-extrabold text-xs shrink-0 mt-0.5 shadow-xs">
                  {idx + 1}
                </span>
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

