import type { ReactNode } from "react";

interface VisiMisiSectionProps {
  visi: string;
  misi: string[];
}

interface VisiStyledSegment {
  text: string;
  emphasis: "normal" | "semibold-italic" | "extrabold-italic";
}

const VISI_EMPHASIS_PATTERNS: Array<{
  phrase: string;
  emphasis: VisiStyledSegment["emphasis"];
}> = [
  { phrase: "pelajar yang aktif", emphasis: "semibold-italic" },
  { phrase: "berkomunikasi dan berkolaborasi", emphasis: "semibold-italic" },
  { phrase: "bertanggungjawab", emphasis: "extrabold-italic" },
];

/**
 * Memecah teks Visi menjadi segmen normal & penekanan miring sesuai desain FigCraft,
 * sekaligus merender huruf kapital asli (mis. huruf awal "M") lebih tinggi dibanding small-caps.
 */
function renderSmallCapsText(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/([A-Z]+)/g);
  return parts.filter(Boolean).map((part, i) => {
    const isUpper = /^[A-Z]+$/.test(part);
    if (isUpper) {
      return (
        <span
          key={`${keyPrefix}-cap-${i}`}
          className="text-[1.375rem] sm:text-[1.6875rem] leading-none"
        >
          {part}
        </span>
      );
    }
    return <span key={`${keyPrefix}-sc-${i}`}>{part}</span>;
  });
}

function renderFormattedVisi(visi: string): ReactNode {
  const segments: VisiStyledSegment[] = [];
  let remaining = visi;

  while (remaining.length > 0) {
    const lower = remaining.toLowerCase();
    let earliestIdx = -1;
    let matchedPattern: (typeof VISI_EMPHASIS_PATTERNS)[number] | null = null;

    for (const pattern of VISI_EMPHASIS_PATTERNS) {
      const idx = lower.indexOf(pattern.phrase);
      if (idx !== -1 && (earliestIdx === -1 || idx < earliestIdx)) {
        earliestIdx = idx;
        matchedPattern = pattern;
      }
    }

    if (earliestIdx === -1 || !matchedPattern) {
      segments.push({ text: remaining, emphasis: "normal" });
      break;
    }

    if (earliestIdx > 0) {
      segments.push({
        text: remaining.slice(0, earliestIdx),
        emphasis: "normal",
      });
    }

    const matchEnd = earliestIdx + matchedPattern.phrase.length;
    segments.push({
      text: remaining.slice(earliestIdx, matchEnd),
      emphasis: matchedPattern.emphasis,
    });

    remaining = remaining.slice(matchEnd);
  }

  return segments.map((seg, idx) => {
    const emphasisClass =
      seg.emphasis === "extrabold-italic"
        ? "font-extrabold italic text-white"
        : seg.emphasis === "semibold-italic"
          ? "font-semibold italic text-white"
          : "font-medium text-white/95";

    return (
      <span key={idx} className={emphasisClass}>
        {renderSmallCapsText(seg.text, `seg-${idx}`)}
      </span>
    );
  });
}

/**
 * SECTION 03: Visi & Misi Bento Cards
 * Sesuai Rancangan FigCraft (Node 1763: Card Visi #0C2B25 + Card Misi #135B43)
 */
export function VisiMisiSection({ visi, misi }: VisiMisiSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[480fr_700fr] gap-5 items-stretch">
      {/* Kartu Visi */}
      <div className="relative min-h-[18.8125rem] overflow-hidden rounded-[1.25rem] border border-white/22 bg-forest-950 text-white p-7 sm:p-[2.0625rem] shadow-[var(--shadow-card)] flex flex-col justify-start">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-3 sm:right-5 -bottom-7 text-[6.25rem] sm:text-[7.5rem] font-extrabold italic leading-none text-[#1C875D]/20"
        >
          VISI
        </span>

        <div className="relative z-10 max-w-[25.875rem] w-full mx-auto text-center">
          <h3 className="text-[1.75rem] sm:text-[2rem] font-extrabold italic leading-[1.2] tracking-normal text-white">
            VISI
          </h3>
          <p className="mt-4 text-[0.95rem] sm:text-[1.125rem] uppercase leading-[1.85] sm:leading-[2.025rem] tracking-[0.01em]">
            {renderFormattedVisi(visi)}
          </p>
        </div>
      </div>

      {/* Kartu Misi */}
      <div className="relative min-h-[18.8125rem] overflow-hidden rounded-[1.25rem] border border-white/22 bg-emerald-800 text-white p-7 sm:p-[2.0625rem] shadow-[var(--shadow-card)] flex flex-col justify-start">
        <span
          aria-hidden="true"
          className="pointer-events-none select-none absolute right-3 sm:right-5 -bottom-7 text-[6.25rem] sm:text-[7.5rem] font-extrabold italic leading-none text-[#1C875D]/20"
        >
          MISI
        </span>

        <div className="relative z-10 w-full">
          <h3 className="text-[1.75rem] sm:text-[2rem] font-extrabold italic leading-[1.2] tracking-normal text-center text-white">
            MISI
          </h3>

          <ol className="mt-4 space-y-4">
            {misi.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                {/* Double-layered pill badge sesuai Group 2 FigCraft */}
                <span className="relative w-[2.375rem] h-[1.8125rem] shrink-0 mt-0.5">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 w-[2rem] h-[1.5625rem] rounded-r-[0.9375rem]"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(255, 212, 80, 0.48) 0%, rgba(255, 212, 80, 0) 100%)",
                    }}
                  />
                  <span className="absolute left-[0.375rem] top-[0.25rem] w-[2rem] h-[1.5625rem] rounded-r-[0.9375rem] bg-gold-500 text-forest-950 font-extrabold text-[0.9375rem] sm:text-[1rem] leading-none inline-flex items-center justify-center">
                    {idx + 1}
                  </span>
                </span>

                <span className="text-[0.9375rem] sm:text-[1rem] font-bold leading-[1.55] text-white/85 text-pretty">
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
