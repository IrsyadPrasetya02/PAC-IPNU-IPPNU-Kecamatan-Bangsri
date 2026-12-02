import type { Metadata } from "next";
import { SectionHeader } from "@/components/layout/section-header";
import { getSiteSettings } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Tentang Kami",
};

export default async function TentangKamiPage() {
  const settings = await getSiteSettings();

  return (
    <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-0 pt-24 md:pt-32 pb-16 md:pb-24 space-y-6">
      <SectionHeader word1="Tentang" word2="Kami" highlightOn="first" />
      <p className="text-sm sm:text-base text-ink-muted max-w-3xl leading-relaxed">
        {settings.tentang_kami}
      </p>
    </section>
  );
}

