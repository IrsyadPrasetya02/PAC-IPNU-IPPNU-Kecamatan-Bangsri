"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  CalendarDays,
} from "lucide-react";
import { SectionHeader } from "@/components/layout/section-header";
import { getKegiatanHref } from "@/lib/kegiatan-routing";
import { formatTanggalIndo, getNamaBulanTahun } from "@/lib/format";
import type { Kegiatan } from "@/types/database";
import { cn } from "@/lib/utils";

const HARI_SINGKAT = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

interface KalenderSectionProps {
  kegiatanList: Kegiatan[];
}

function parseYearMonth(dateStr: string): { year: number; month0: number } {
  const [y, m] = dateStr.split("-").map(Number);
  return { year: y, month0: m - 1 };
}

function toIsoDate(year: number, month0: number, day: number): string {
  const mm = String(month0 + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

/**
 * SECTION 04: Kalender Kegiatan Interaktif
 * Sesuai PRD Bagian 4.1.4:
 * - Kiri: Kalender bulanan; tanggal yang memiliki agenda ditandai visual & dapat diklik.
 * - Tanggal kosong TIDAK dapat dipilih (non-interactive).
 * - Kanan: Container Deskripsi Kegiatan (Judul, Tanggal/Waktu, Lokasi, Deskripsi).
 */
export function KalenderSection({ kegiatanList }: KalenderSectionProps) {
  // Index kegiatan berdasarkan tanggal YYYY-MM-DD (O(1) lookup)
  const eventsByDate = useMemo(() => {
    const map = new Map<string, Kegiatan[]>();
    for (const item of kegiatanList) {
      const key = item.tanggal.slice(0, 10);
      const bucket = map.get(key);
      if (bucket) {
        bucket.push(item);
      } else {
        map.set(key, [item]);
      }
    }
    return map;
  }, [kegiatanList]);

  // Tentukan tanggal & bulan awal secara deterministik dari daftar kegiatan (tanpa new Date() saat prerender)
  const initialTarget = useMemo(() => {
    if (kegiatanList.length === 0) {
      return { year: 2026, month0: 11, dateKey: null as string | null };
    }
    const first = kegiatanList[0];
    const preferred =
      kegiatanList.find(
        (k) =>
          k.tanggal.slice(0, 7) === first.tanggal.slice(0, 7) &&
          k.tanggal.endsWith("-12")
      ) || first;
    const { year, month0 } = parseYearMonth(preferred.tanggal);
    return { year, month0, dateKey: preferred.tanggal.slice(0, 10) };
  }, [kegiatanList]);

  const [viewYear, setViewYear] = useState(initialTarget.year);
  const [viewMonth0, setViewMonth0] = useState(initialTarget.month0);
  const [selectedDate, setSelectedDate] = useState<string | null>(
    initialTarget.dateKey
  );
  const [selectedEventIdx, setSelectedEventIdx] = useState(0);

  const monthPrefix = `${viewYear}-${String(viewMonth0 + 1).padStart(2, "0")}`;
  const monthEventCount = useMemo(() => {
    let count = 0;
    for (const k of kegiatanList) {
      if (k.tanggal.startsWith(monthPrefix)) count += 1;
    }
    return count;
  }, [kegiatanList, monthPrefix]);

  const firstWeekday = new Date(viewYear, viewMonth0, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth0 + 1, 0).getDate();

  const selectedEvents = selectedDate ? eventsByDate.get(selectedDate) ?? [] : [];
  const activeEvent = selectedEvents[selectedEventIdx] ?? selectedEvents[0] ?? null;

  function handleChangeMonth(delta: number) {
    const next = new Date(viewYear, viewMonth0 + delta, 1);
    const ny = next.getFullYear();
    const nm = next.getMonth();
    setViewYear(ny);
    setViewMonth0(nm);

    // Pilih otomatis agenda pertama di bulan tersebut jika ada; jika tidak, tampilkan panduan
    const nextPrefix = `${ny}-${String(nm + 1).padStart(2, "0")}`;
    const firstInMonth = kegiatanList.find((k) =>
      k.tanggal.startsWith(nextPrefix)
    );
    setSelectedDate(firstInMonth ? firstInMonth.tanggal.slice(0, 10) : null);
    setSelectedEventIdx(0);
  }

  function handleSelectDate(isoDate: string) {
    if (!eventsByDate.has(isoDate)) return;
    setSelectedDate(isoDate);
    setSelectedEventIdx(0);
  }

  return (
    <section id="kalender-section" className="px-3 sm:px-6 scroll-mt-24">
      <div
        className="relative max-w-[86.625rem] mx-auto overflow-hidden rounded-[1.625rem] sm:rounded-[1.75rem] text-white px-5 pt-7 pb-[2.5625rem] sm:px-10 sm:pt-10 sm:pb-[3.875rem] lg:px-12 lg:pt-11 lg:pb-[4.875rem] shadow-[var(--shadow-float)] border border-white/15"
        style={{
          background:
            "linear-gradient(102deg, #09251E 0%, #0D3C2F 18%, #12563F 42%, #145F46 100%)",
        }}
      >
        {/* Oversized Bottom Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-2 sm:-bottom-3.5 lg:-bottom-5 left-0 right-0 text-center font-extrabold italic tracking-[0.015em] text-[#114F3B]/55 leading-none whitespace-nowrap"
          style={{ fontSize: "clamp(1.95rem, 8.1vw, 7.25rem)" }}
        >
          KALENDER KEGIATAN
        </div>

        <div className="relative z-10 max-w-[71.25rem] mx-auto space-y-7">
          {/* Header */}
          <div className="space-y-2.5">
            <SectionHeader
              word1="Kalender"
              word2="Kegiatan"
              highlightOn="second"
              theme="dark"
            />
            <p className="text-xs sm:text-[0.8125rem] font-semibold text-white/85 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-gold-500 inline-block shrink-0" />
              <span>Pilih tanggal bertanda emas untuk melihat detail kegiatan</span>
            </p>
          </div>

          {/* 2-Column Calendar + Event Detail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Kiri: Komponen Kalender Bulanan */}
            <div className="lg:col-span-7 bg-forest-950/80 backdrop-blur-sm rounded-[1.25rem] p-5 sm:p-7 border border-white/15 shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleChangeMonth(-1)}
                    aria-label="Bulan Sebelumnya"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <h3 className="text-base sm:text-lg font-extrabold min-w-[9.375rem] text-center">
                    {getNamaBulanTahun(viewYear, viewMonth0)}
                  </h3>
                  <button
                    type="button"
                    onClick={() => handleChangeMonth(1)}
                    aria-label="Bulan Berikutnya"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

                <span className="text-[0.6875rem] font-bold px-3 py-1 rounded-full bg-emerald-800 text-gold-400 border border-white/15">
                  {monthEventCount} Agenda Aktif
                </span>
              </div>

              {/* Nama Hari */}
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2 text-center text-[0.6875rem] sm:text-xs font-bold text-white/45 mb-2.5">
                {HARI_SINGKAT.map((hari) => (
                  <div key={hari}>{hari}</div>
                ))}
              </div>

              {/* Grid Tanggal */}
              <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
                {Array.from({ length: firstWeekday }).map((_, idx) => (
                  <div key={`blank-${idx}`} className="h-10 sm:h-11" />
                ))}

                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const iso = toIsoDate(viewYear, viewMonth0, day);
                  const hasEvent = eventsByDate.has(iso);
                  const isSelected = selectedDate === iso;

                  if (!hasEvent) {
                    return (
                      <div
                        key={iso}
                        aria-disabled="true"
                        className="h-10 sm:h-11 rounded-xl flex items-center justify-center text-xs sm:text-[0.8125rem] font-medium text-white/25 select-none"
                      >
                        {day}
                      </div>
                    );
                  }

                  return (
                    <button
                      key={iso}
                      type="button"
                      onClick={() => handleSelectDate(iso)}
                      aria-label={`Lihat kegiatan tanggal ${formatTanggalIndo(iso, "long")}`}
                      aria-pressed={isSelected}
                      className={cn(
                        "h-10 sm:h-11 rounded-[0.4375rem] flex flex-col items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400",
                        isSelected
                          ? "bg-gold-500 text-forest-950 font-extrabold scale-105 shadow-md ring-1 ring-white/70"
                          : "bg-emerald-800 text-white hover:bg-emerald-600 font-bold border border-white/15"
                      )}
                    >
                      <span className="text-xs sm:text-[0.8125rem] leading-none">
                        {day}
                      </span>
                      <span
                        className={cn(
                          "w-1.5 h-1.5 rounded-full mt-1",
                          isSelected ? "bg-forest-950" : "bg-gold-400"
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Kanan: Container Deskripsi Kegiatan */}
            <div className="lg:col-span-5 bg-surface text-forest-950 rounded-[1.25rem] p-6 sm:p-8 border border-line shadow-xl flex flex-col justify-between min-h-[18.125rem]">
              {activeEvent ? (
                <>
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[0.6875rem] font-bold px-3 py-1 rounded-full bg-emerald-800 text-gold-400">
                        {formatTanggalIndo(activeEvent.tanggal, "long")}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-subtle">
                        <Clock className="w-3.5 h-3.5" />
                        {activeEvent.waktu}
                      </span>
                    </div>

                    {selectedEvents.length > 1 ? (
                      <div className="flex flex-wrap gap-1.5">
                        {selectedEvents.map((ev, idx) => (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => setSelectedEventIdx(idx)}
                            className={cn(
                              "px-2.5 py-1 rounded-full text-[0.6875rem] font-bold cursor-pointer transition-colors",
                              idx === selectedEventIdx
                                ? "bg-gold-100 text-forest-950"
                                : "bg-canvas text-ink-subtle hover:text-forest-950"
                            )}
                          >
                            Agenda {idx + 1}
                          </button>
                        ))}
                      </div>
                    ) : null}

                    <h3 className="text-xl sm:text-2xl font-extrabold text-forest-950 leading-snug">
                      {activeEvent.judul}
                    </h3>

                    <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-800 font-bold">
                      <MapPin className="w-4 h-4 shrink-0" />
                      <span>{activeEvent.lokasi}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
                      {activeEvent.deskripsi}
                    </p>
                  </div>

                  <div className="pt-4 mt-6 border-t border-line flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-ink-subtle">
                      Terbuka untuk Pelajar Bangsri
                    </span>
                    <Link
                      href={getKegiatanHref(activeEvent)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-800 hover:bg-forest-950 text-white px-4 py-2 font-bold transition-colors"
                    >
                      <span>Lihat Detail Kegiatan</span>
                      <ArrowRight className="w-3.5 h-3.5 text-gold-400" />
                    </Link>
                  </div>
                </>
              ) : (
                <div className="my-auto text-center space-y-3 py-8">
                  <div className="w-12 h-12 rounded-full bg-emerald-600/12 text-emerald-800 mx-auto flex items-center justify-center">
                    <CalendarDays className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-extrabold text-forest-950">
                    Pilih Tanggal Agenda
                  </h4>
                  <p className="text-xs sm:text-sm text-ink-muted max-w-xs mx-auto leading-relaxed">
                    Pilih tanggal yang ditandai warna hijau/emas pada kalender di
                    samping untuk melihat rincian kegiatan.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
