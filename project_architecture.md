# ARCHITECTURE (Tahap 1)

## Tech Stack
- **Framework:** Astro (SSG)
- **Bahasa:** TypeScript (Strict)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + `@tailwindcss/typography`
- **Konten:** MDX (`@astrojs/mdx`)

## Struktur Direktori
- `src/consts.ts`: konfigurasi situs & daftar navigasi (satu sumber kebenaran)
- `src/layouts/BaseLayout.astro`: head/SEO dasar, font, skip-link, Navbar, Footer
- `src/components/`: `Navbar.astro` (indikator aktif + menu mobile), `Footer.astro`, `PageHeader.astro`
- `src/styles/global.css`: design tokens (`@theme`) dan utility: `border-strong`, `border-b-strong`, `border-t-strong`, `wrap`, `label-mono`
- `src/pages/`: `/`, `/work`, `/blog`, `/about`
- `src/content/{work,blog}`: disiapkan untuk Content Collections (Tahap 2)

## Design System
| Token | Nilai | Keterangan |
|---|---|---|
| `paper` | `#F7F5F0` | Latar utama (Warm Off-White) |
| `surface` | `#EFECE6` | Latar kartu / permukaan sekunder |
| `ink` | `#141413` | Teks utama & garis struktur |
| `muted` | `#575550` | Teks sekunder / metadata |
| `accent` | `#E04F33` | Warna aksen tunggal (Terracotta) |
| `line` | `#D6D2C8` | Garis pemisah halus |
| Heading / Body / Meta | Space Grotesk / Plus Jakarta Sans / JetBrains Mono | Pasangan font editorial & teknis |

- **Aturan Visual:** Garis struktur `1.5px` `#141413`. Tanpa *typing effect*, gradasi generik, atau *blurry shadow*.
- **Catatan Aksesibilitas:** Aksen `#E04F33` di atas latar `paper` memiliki rasio kontras sekitar 3.5:1, sehingga dipakai untuk elemen besar/non-teks (garis bawah aktif, titik brand, bar menu). Teks ukuran kecil tetap memakai `ink` atau `muted`.