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
  const darkHighlightBg =
    "bg-[linear-gradient(270deg,#EAB308_0%,rgba(234,179,8,0.86)_38%,rgba(234,179,8,0.26)_78%,rgba(234,179,8,0)_100%)]";

  if (!word2) {
    return (
      <div className={cn(align === "center" ? "text-center" : "text-left", className)}>
        <span
          className={cn(
            "inline-block font-mono font-bold italic text-4xl sm:text-[3rem] pl-4 pr-3.5 py-0.5 leading-none",
            isDark
              ? cn("text-white", darkHighlightBg)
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
              ? cn(darkHighlightBg, "pl-3.5 pr-2.5 py-0.5")
              : "bg-emerald-600/22 px-2.5 py-0.5")
        )}
      >
        {word1}
      </span>
      <span
        className={cn(
          "font-mono font-bold italic text-4xl sm:text-[3rem] ml-2 leading-none",
          isDark ? "text-white" : "text-forest-950",
          highlightOn === "second" &&
            (isDark
              ? cn(darkHighlightBg, "pl-4 pr-3.5 py-1")
              : "bg-emerald-600/22 px-3 py-0.5")
        )}
      >
        {word2}
      </span>
    </div>
  );
}

