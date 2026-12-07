import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  JetBrains_Mono,
  Playfair_Display,
} from "next/font/google";
import { DEFAULT_OG_IMAGE, getSiteUrl, SITE_NAME } from "@/lib/seo";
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
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Wadah kaderisasi, ruang literasi, arsip dokumentasi kegiatan, dan kolaborasi pelajar Nahdlatul Ulama di Kecamatan Bangsri, Jepara.",
  keywords: [
    "PAC IPNU IPPNU Kecamatan Bangsri",
    "IPNU Bangsri",
    "IPPNU Bangsri",
    "Pelajar NU Jepara",
    "Karya Kader IPNU IPPNU",
    "Kabar Pelajar NU Bangsri",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: SITE_NAME,
    description:
      "Pusat informasi digital, ruang literasi kader, arsip dokumentasi, dan jadwal agenda PAC IPNU IPPNU Kecamatan Bangsri.",
    siteName: SITE_NAME,
    url: "/",
    locale: "id_ID",
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description:
      "Pusat informasi digital, ruang literasi kader, dan jadwal agenda PAC IPNU IPPNU Kecamatan Bangsri.",
    images: [DEFAULT_OG_IMAGE],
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
      <body className="min-h-screen flex flex-col overflow-x-clip selection:bg-gold-100 selection:text-forest-950">
        {children}
      </body>
    </html>
  );
}
