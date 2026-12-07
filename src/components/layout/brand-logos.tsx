import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogosProps {
  size?: number;
  className?: string;
}

/**
 * Pasangan Logo Resmi Organisasi (Selalu Berdampingan):
 * - Sebelah Kiri: LOGO IPNU RESMI KONGRES 2018
 * - Sebelah Kanan: LOGO RESMI IPPNU
 */
export function BrandLogos({ size = 36, className }: BrandLogosProps) {
  const sizeRem = `${size / 16}rem`;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 shrink-0 select-none",
        className
      )}
    >
      <Image
        src="/images/logo-ipnu.png"
        alt="Logo IPNU"
        width={size}
        height={size}
        priority
        style={{ width: sizeRem, height: sizeRem }}
        className="shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
      />
      <Image
        src="/images/logo-ippnu.png"
        alt="Logo IPPNU"
        width={size}
        height={size}
        priority
        style={{ width: sizeRem, height: sizeRem }}
        className="shrink-0 object-contain transition-transform duration-200 group-hover:scale-105"
      />
    </span>
  );
}

