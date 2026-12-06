"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  Feather,
  Images,
  LayoutDashboard,
  Newspaper,
  Settings2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const ADMIN_NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
    exact: true,
  },
  {
    label: "Profil & Pengaturan",
    href: "/admin/profil",
    icon: Settings2,
    exact: false,
  },
  {
    label: "Kalender Kegiatan",
    href: "/admin/kegiatan",
    icon: CalendarDays,
    exact: false,
  },
  {
    label: "Dokumentasi",
    href: "/admin/dokumentasi",
    icon: Images,
    exact: false,
  },
  {
    label: "Karya Kader",
    href: "/admin/karya",
    icon: Feather,
    exact: false,
  },
  {
    label: "Kabar Berita",
    href: "/admin/kabar",
    icon: Newspaper,
    exact: false,
  },
] as const;

function isItemActive(pathname: string, href: string, exact: boolean): boolean {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminSidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Menu Modul Admin" className="space-y-1">
      {ADMIN_NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = isItemActive(pathname, item.href, item.exact);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs sm:text-[0.8125rem] transition-all duration-150",
              active
                ? "bg-emerald-800 text-white font-bold shadow-xs"
                : "text-ink-muted font-semibold hover:bg-canvas hover:text-forest-950"
            )}
          >
            <Icon
              className={cn(
                "w-4 h-4 shrink-0",
                active ? "text-gold-400" : "text-ink-subtle"
              )}
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AdminMobileTabNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu Modul Admin Mobile"
      className="lg:hidden border-b border-line bg-surface px-3 py-2 overflow-x-auto no-scrollbar"
    >
      <div className="flex items-center gap-1.5 min-w-max">
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isItemActive(pathname, item.href, item.exact);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-colors whitespace-nowrap",
                active
                  ? "bg-emerald-800 text-white font-bold"
                  : "bg-canvas text-ink-muted font-semibold hover:text-forest-950"
              )}
            >
              <Icon
                className={cn(
                  "w-3.5 h-3.5",
                  active ? "text-gold-400" : "text-ink-subtle"
                )}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

