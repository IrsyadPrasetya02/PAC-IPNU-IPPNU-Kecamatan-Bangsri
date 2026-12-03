import { Suspense } from "react";
import {
  PublicNavbar,
  PublicNavbarFallback,
} from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { getSiteSettings } from "@/lib/supabase/server";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <div className="min-h-screen flex flex-col pb-28 md:pb-4">
      <Suspense fallback={<PublicNavbarFallback />}>
        <PublicNavbar />
      </Suspense>

      <main className="flex-1">{children}</main>

      <Footer settings={settings} />
    </div>
  );
}

