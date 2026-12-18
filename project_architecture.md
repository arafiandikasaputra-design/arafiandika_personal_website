# ARCHITECTURE

## Stack
Astro (SSG) · TypeScript strict · Tailwind CSS v4 (`@tailwindcss/vite`) · `@tailwindcss/typography` · `@astrojs/mdx` · `@astrojs/sitemap` · `@astrojs/rss`

## Identitas
- Brand: `arafiandika` (di Navbar tampil `arafiandika.` dengan titik aksen)
- Positioning: Web & Mobile Developer (pembelajar aktif, fokus fullstack)
- Bahasa utama: Indonesia (editorial santai-profesional)

## Struktur
- `astro.config.mjs`: `site` (URL produksi), integrasi mdx + sitemap, plugin Tailwind
- `src/consts.ts`: `SITE` (nama, tagline, deskripsi, bahasa), `NAV_LINKS`, `SOCIAL_LINKS` (LinkedIn, GitHub, Email, RSS)
- `src/content.config.ts`: skema Content Collections (`work`, `blog`)
- `src/content/{work,blog}/*.mdx`: konten
- `src/utils/content.ts`: query koleksi (artikel terbit, proyek terurut/featured, tag unik)
- `src/utils/format.ts`: `formatDate`, `readingTime`
- `src/layouts/BaseLayout.astro`: head SEO (canonical, OpenGraph, Twitter Card, link RSS & sitemap), font, skip-link, Navbar, Footer
- `src/components/`: Navbar, Footer (hak cipta + GitHub/LinkedIn/RSS), PageHeader, Pill, WorkItem, PostItem, Prose
- `src/styles/global.css`: design tokens, utility (`border-strong`, `wrap`, `label-mono`, `list-rules`), `.prose-editorial`
- `src/pages/`: `/`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/about`, `/rss.xml`
- `public/robots.txt`: menunjuk ke `sitemap-index.xml`

## Halaman About (`/about`)
Tiga blok editorial: Tentang Saya, Terhubung & Kontak (daftar bergaris tegas ke LinkedIn, GitHub, Email dari `SOCIAL_LINKS`), dan Colophon.

## SEO & distribusi
- Sitemap otomatis (`sitemap-index.xml`, `sitemap-0.xml`) saat build, berdasarkan `site`.
- RSS `src/pages/rss.xml.ts` memakai `getPublishedPosts()` (draft tidak ikut).
- `BaseLayout` menerima prop opsional `image` dan `ogType`; tanpa `image`, Twitter Card memakai `summary`.
- Wajib: ganti `site` di `astro.config.mjs` dan domain di `public/robots.txt` saat domain final siap.

## Alur data
1. Frontmatter divalidasi Zod di `content.config.ts`.
2. Halaman memakai helper di `utils/content.ts`.
3. Halaman detail statis lewat `getStaticPaths()` dengan `slug = entry.id`.
4. Filter tag blog: `data-tags` pada tiap `PostItem`, skrip vanilla di `blog/index.astro`, sinkron dengan `?tag=`.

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