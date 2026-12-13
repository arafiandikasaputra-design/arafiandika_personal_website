# ARCHITECTURE

## Stack
Astro (SSG) · TypeScript strict · Tailwind CSS v4 (`@tailwindcss/vite`) · `@tailwindcss/typography` · `@astrojs/mdx`

## Struktur
- `src/consts.ts`: konfigurasi situs & daftar navigasi
- `src/content.config.ts`: skema Content Collections (`work`, `blog`) dengan `glob` loader
- `src/content/{work,blog}/*.mdx`: konten
- `src/utils/content.ts`: query koleksi (artikel terbit, proyek terurut/featured, tag unik)
- `src/utils/format.ts`: `formatDate` (id-ID, UTC) dan `readingTime` (200 wpm)
- `src/layouts/BaseLayout.astro`: head/SEO dasar, font, skip-link, Navbar, Footer
- `src/components/`: Navbar, Footer, PageHeader, Pill, WorkItem, PostItem, Prose
- `src/styles/global.css`: design tokens (`@theme`), utility (`border-strong`, `wrap`, `label-mono`, `list-rules`), warna `.prose-editorial`
- `src/pages/`: `/`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/about`

## Alur data (Tahap 2)
1. Frontmatter divalidasi Zod di `content.config.ts`.
2. Halaman memakai helper di `utils/content.ts` (draft otomatis tersaring).
3. Halaman detail dibuat statis lewat `getStaticPaths()` dengan `slug = entry.id` (nama file).
4. Filter tag blog: tiap `PostItem` membawa `data-tags` (JSON); skrip vanilla di `blog/index.astro` menyembunyikan/menampilkan item, mengatur `aria-pressed`, dan menyinkronkan `?tag=` di URL.

## Design system
| Token | Nilai |
|---|---|
| paper | #F7F5F0 |
| surface | #EFECE6 |
| ink | #141413 |
| muted | #575550 |
| accent | #E04F33 (aksen tunggal) |
| line | #D6D2C8 |
| Heading / Body / Meta | Space Grotesk / Plus Jakarta Sans / JetBrains Mono |

Garis struktur 1.5px #141413. Tanpa typing effect, gradasi, atau blurry shadow.

## Catatan aksesibilitas
Aksen #E04F33 di atas paper berkontras sekitar 3.5:1, jadi dipakai untuk elemen besar/non-teks atau dengan teks ink di atasnya. Teks kecil memakai ink/muted.