import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["500", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: {
    default: "PAC IPNU IPPNU Kecamatan Bangsri",
    template: "%s | PAC IPNU IPPNU Kecamatan Bangsri",
  },
  description:
    "Wadah kaderisasi, ruang literasi, arsip dokumentasi kegiatan, dan kolaborasi pelajar Nahdlatul Ulama di Kecamatan Bangsri, Jepara.",
  openGraph: {
    title: "PAC IPNU IPPNU Kecamatan Bangsri",
    description:
      "Pusat informasi digital, ruang literasi kader, dan jadwal agenda PAC IPNU IPPNU Kecamatan Bangsri.",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col overflow-x-hidden selection:bg-gold-100 selection:text-forest-950">
        {children}
      </body>
    </html>
  );
}
