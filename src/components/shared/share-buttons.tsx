"use client";

import { useState } from "react";
import { Check, Link2, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShareButtonsProps {
  title: string;
}

/**
 * Tombol Bagikan ke WhatsApp & Salin Tautan (PRD Bagian 4.3 & 8.1)
 */
export function ShareButtons({ title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  function handleShareWhatsApp() {
    const currentUrl =
      typeof window !== "undefined" ? window.location.href : "";
    const text = encodeURIComponent(`${title}\n\nBaca selengkapnya: ${currentUrl}`);
    window.open(`https://wa.me/?text=${text}`, "_blank", "noopener,noreferrer");
  }

  async function handleCopyLink() {
    if (typeof window === "undefined") return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback jika clipboard diblokir browser
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button
        type="button"
        variant="emerald"
        size="sm"
        onClick={handleShareWhatsApp}
      >
        <Share2 className="w-3.5 h-3.5 text-gold-400" />
        <span>Bagikan WhatsApp</span>
      </Button>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={handleCopyLink}
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-800">Tautan Tersalin</span>
          </>
        ) : (
          <>
            <Link2 className="w-3.5 h-3.5 text-emerald-800" />
            <span>Salin Tautan</span>
          </>
        )}
      </Button>
    </div>
  );
}

