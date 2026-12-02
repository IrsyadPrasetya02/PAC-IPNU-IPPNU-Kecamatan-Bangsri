import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  word1: string;
  word2?: string;
  align?: "left" | "center";
  highlightOn?: "first" | "second";
  theme?: "light" | "dark";
  className?: string;
}

/**
 * Header Section khas desain FigCraft PAC IPNU IPPNU Bangsri:
 * Kombinasi Plus Jakarta Sans Bold + Highlight Block + JetBrains Mono Bold Italic.
 */
export function SectionHeader({
  word1,
  word2,
  align = "left",
  highlightOn = "first",
  theme = "light",
  className,
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  if (!word2) {
    return (
      <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
        <span
          className={cn(
            "inline-block font-mono font-bold italic text-4xl sm:text-[3rem] px-4 py-0.5 leading-none",
            isDark
              ? "text-white bg-gradient-to-r from-gold-500 via-gold-500/85 to-gold-500/10"
              : "text-forest-950 bg-emerald-600/22"
          )}
        >
          {word1}
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-baseline flex-wrap",
        align === "center" && "justify-center w-full",
        className
      )}
    >
      <span
        className={cn(
          "text-3xl sm:text-[2.5rem] font-bold leading-tight",
          isDark ? "text-white" : "text-forest-950",
          highlightOn === "first" &&
            (isDark
              ? "bg-gradient-to-r from-gold-500 via-gold-500/85 to-gold-500/10 px-2.5 py-0.5"
              : "bg-emerald-600/22 px-2.5 py-0.5")
        )}
      >
        {word1}
      </span>
      <span
        className={cn(
          "font-mono font-bold italic text-4xl sm:text-[3rem] ml-2.5 leading-none",
          isDark ? "text-white" : "text-forest-950",
          highlightOn === "second" &&
            (isDark
              ? "bg-gradient-to-r from-gold-500 via-gold-500/85 to-gold-500/10 px-3 py-0.5 rounded-xs"
              : "bg-emerald-600/22 px-3 py-0.5")
        )}
      >
        {word2}
      </span>
    </div>
  );
}

