# CHANGELOG

## [Tahap 4A] Real Work Projects & Content Cleanup
- Studi kasus nyata: Sistem Presensi Biometrik FaceNet & Anti-Spoofing dan BACITU — Sahabat Cilik TK (`src/content/work/`)
- Hapus proyek sampel (`toko-online-umkm`, `sistem-informasi-perpustakaan`)
- Hapus artikel sampel blog; koleksi `blog` sementara kosong (halaman menampilkan empty state)
- `SOCIAL_LINKS.github` diperbarui ke profil GitHub asli

## [Tahap 3] Brand Identity, About Page & Technical SEO
### 3A
- Brand `arafiandika`, tagline "Web & Mobile Developer" (`src/consts.ts`)
- `SOCIAL_LINKS` (LinkedIn, GitHub, Email, RSS) sebagai sumber tautan tunggal
- Copywriting Hero Home; Footer berisi hak cipta dan tautan GitHub, LinkedIn, RSS
### 3B
- Halaman `/about` dengan 3 blok: Tentang Saya, Terhubung & Kontak, Colophon
### 3C
- `@astrojs/sitemap` dan `@astrojs/rss`; `site` diset ke `https://arafiandika.com`
- Endpoint `/rss.xml` dari artikel terbit
- `BaseLayout`: canonical, OpenGraph, Twitter Card, link RSS dan sitemap
- `public/robots.txt`
### 3D
- Pembaruan `ARCHITECTURE.md` dan `CHANGELOG.md`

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