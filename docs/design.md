# DESIGN.md — PAC IPNU IPPNU Kecamatan Bangsri (Official Heritage Bento)

## 1. Design Philosophy & Aesthetic Direction
1. **Official Identity, Modern Craft:** Menurunkan warna resmi logo IPNU & IPPNU (Hijau Tua, Kuning Bintang, Putih) ke dalam sistem desain web modern yang berwibawa, bersih, dan nyaman dibaca.
2. **60-30-10 Visual Balance:** 60% ruang bersih (`#F4F6F5` & `#FFFFFF`), 30% hijau identitas (`#0C2B25` & `#135B43`), dan 10% aksen kuning emas (`#EAB308`) sebagai titik fokus interaksi.
3. **Signature Hairline White Stroke:** Setiap kartu, *floating navbar*, *badge*, dan panel gelap menggunakan garis tepi putih sangat tipis (*ultra-thin white stroke*) untuk ketajaman tepi yang modern.
4. **Floating Ergonomics:** Navigasi mengambang (*floating pill* di desktop; *floating circular logo* + *bottom dock* di mobile) memastikan 5 menu utama selalu mudah dijangkau.

---

## 2. Foundation Tokens

### 2.1 Color Palette (Semantic)
| Token | HEX | OKLCH | Role & WCAG AA Contrast Notes |
| :--- | :--- | :--- | :--- |
| `--color-forest-950` | `#0C2B25` | `oklch(0.25 0.04 172)` | Primary ink, Hero, Footer, dark calendar panel. Contrast on `#F4F6F5`: **14.3:1 (Pass AAA)**. |
| `--color-emerald-800` | `#135B43` | `oklch(0.42 0.09 162)` | Primary brand green (official logo match), active nav, feature band. White text contrast: **7.9:1 (Pass AAA)**. |
| `--color-emerald-600` | `#1C875D` | `oklch(0.55 0.11 160)` | Hover states, inline headline highlights, active links. White text contrast: **4.55:1 (Pass AA)**. |
| `--color-gold-500` | `#EAB308` | `oklch(0.79 0.17 86)` | Warm Star Gold accent (10% rule): key CTA, calendar active dots, icon badges. **Always pair with `#0C2B25` text (9.8:1 AAA)**. |
| `--color-gold-100` | `#FEF9C3` | `oklch(0.97 0.05 102)` | Soft gold tint for category pills & subtle highlights. |
| `--color-canvas` | `#F4F6F5` | `oklch(0.97 0.003 160)` | Main page background (clean cool off-white). |
| `--color-surface` | `#FFFFFF` | `oklch(1 0 0)` | Elevated cards, event detail panel, modals. |
| `--stroke-white-dark` | `rgba(255, 255, 255, 0.22)` | — | **Ultra-thin white stroke (`1px`)** on `#0C2B25` and `#135B43` surfaces. |
| `--stroke-white-light` | `rgba(255, 255, 255, 0.92)` | — | **Ultra-thin white stroke (`1px`)** on glassmorphic navbars & elevated cards. |

### 2.2 Typography
- **Primary Sans (`--font-sans`):** `'Plus Jakarta Sans', system-ui, sans-serif`
- **Mono (`--font-mono`):** `'JetBrains Mono', monospace`

| Role | Desktop / Mobile | Weight | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- |
| **Display (Hero)** | `3.5rem` / `2.25rem` | `800` | `1.08` | `-0.03em` |
| **H1 (Page)** | `2.5rem` / `1.875rem` | `700` | `1.15` | `-0.025em` |
| **H2 (Section)** | `2rem` / `1.5rem` | `700` | `1.2` | `-0.02em` |
| **H3 (Card)** | `1.25rem` / `1.125rem` | `700` | `1.3` | `-0.01em` |
| **Body** | `1rem` / `0.9375rem` | `400` | `1.65` | `0em` |
| **Caption / Pill** | `0.75rem` | `600` | `1.3` | `0.02em` |

### 2.3 Spacing, Layout & Grid
- **Base Unit:** `4px`.
- **Container Max-Width:** `1200px` (`max-w-6xl`), padding `px-4 sm:px-6 lg:px-8`.
- **Mobile Bottom Clearance:** `pb-28 md:pb-0` on `<body>`.
- **Breakpoints:** `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`.

### 2.4 Shape, Stroke & Elevation
- `--radius-sm`: `0.75rem` (12px — calendar cells, inputs)
- `--radius-md`: `1.25rem` (20px — bento cards, doc cards)
- `--radius-lg`: `1.75rem` (28px — hero banner, emerald calendar band)
- `--radius-full`: `9999px` (pills, floating navbars, circular mobile logo)
- `--shadow-card`: `0 8px 24px -8px rgba(12, 43, 37, 0.07)`
- `--shadow-float`: `0 14px 34px -8px rgba(12, 43, 37, 0.18)`

### 2.5 Motion
- **Micro-interaction:** `150ms cubic-bezier(0.2, 0, 0, 1)`
- **Panel / Tab / Calendar:** `250ms cubic-bezier(0.22, 1, 0.36, 1)`
- **Contact Jump:** `scroll-behavior: smooth` to `#footer`.

---

## 3. Atomic Design Component Inventory
- **Atoms:** `Button` (`gold-cta`, `emerald-primary`, `dark-outline`), `CategoryPill`, `LogoEmblem`, `CalendarDayCell`.
- **Molecules:** `NavLinkItem`, `EventDetailCard`, `DocAlbumCard`, `KaryaCard`, `KabarCard`, `AdminStatCard`.
- **Organisms:** `FloatingDesktopNavbar`, `FloatingMobileLogo`, `FloatingMobileDock`, `HeroBanner`, `VisiMisiBento`, `EmeraldCalendarBand`, `DocGallerySection`, `FooterContact`, `AdminCrudModal`.
- **Templates:** `PublicLayout`, `AdminLayout`.

---

## 4. Component State Matrix
| Component | Default | Hover | Focus-Visible | Active / Selected | Disabled | Empty / Loading |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Gold CTA Button** | `bg-[#EAB308] text-[#0C2B25] border border-white/40` | `brightness-105 -translate-y-0.5` | `ring-2 ring-[#EAB308] ring-offset-2` | `scale-[0.98]` | `opacity-50 cursor-not-allowed` | Spinner + `"Memproses..."` |
| **Nav Pill (Desktop)** | `text-[#0C2B25]/70` | `text-[#0C2B25] bg-white` | `ring-2 ring-[#135B43]` | `bg-[#135B43] text-white border border-white/25` | N/A | N/A |
| **Calendar Day (Empty)** | `text-white/25` | None | Not focusable | Cannot select | `pointer-events-none` | N/A |
| **Calendar Day (Has Event)** | `bg-[#135B43] text-white border border-white/20` + `#EAB308` dot | `bg-[#1C875D] cursor-pointer` | `ring-2 ring-[#EAB308]` | `bg-[#EAB308] text-[#0C2B25] font-extrabold border border-white/60` | N/A | Right panel prompt |
| **Elevated Card** | `bg-white border border-white/90 shadow-card` | `-translate-y-1 border-[#1C875D]/35` | `ring-2 ring-[#135B43]` | `scale-[0.99]` | N/A | Skeleton shimmer |