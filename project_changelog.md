# CHANGELOG

## [Tahap 2] Content Collections, Dynamic Pages & Tag Filtering
- Content Layer API: koleksi `work` dan `blog` (`src/content.config.ts`, glob loader)
- Halaman `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]` dengan data nyata
- Filter tag blog (vanilla JS, instan, mendukung `?tag=`), estimasi waktu baca
- Komponen baru: Pill, WorkItem, PostItem, Prose; utilitas `list-rules`, `.prose-editorial`
- Home menampilkan Selected Work (`featured`) dan 3 tulisan terbaru
- 4 konten sampel `.mdx`

## [Tahap 1] Project Initialization & Base Layout
- Inisialisasi Astro (minimal, TS strict), Tailwind v4, Typography, MDX
- Design system: token warna, font, utility garis tegas
- BaseLayout, Navbar (aktif + mobile), Footer, PageHeader
- Placeholder halaman: Home, Work, Blog, About