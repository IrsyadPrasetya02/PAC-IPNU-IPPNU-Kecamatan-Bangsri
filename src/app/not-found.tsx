import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-canvas">
      <div className="max-w-md w-full bg-surface rounded-[28px] p-8 sm:p-10 border border-line shadow-[var(--shadow-card)] text-center space-y-5">
        <span className="inline-block px-3.5 py-1 rounded-full bg-gold-100 text-forest-950 font-mono text-xs font-bold">
          404 • Halaman Tidak Ditemukan
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-950">
          Konten Belum Tersedia
        </h1>
        <p className="text-sm text-ink-muted leading-relaxed">
          Halaman atau artikel yang Anda tuju mungkin telah dipindahkan atau
          belum dipublikasikan.
        </p>
        <div className="pt-2">
          <Link href="/" className={cn(buttonVariants({ variant: "emerald" }))}>
            <ArrowLeft className="w-4 h-4 text-gold-400" />
            <span>Kembali ke Beranda</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

