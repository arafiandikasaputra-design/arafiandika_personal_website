# CONTENT SCHEMA & SPECIFICATION (Tahap 2)

## 1. Strategi Konten
- **Work (`src/content/work/*.mdx`):** Khusus menampilkan proyek pilihan untuk kebutuhan portofolio freelance (proyek komersial maupun studi kasus akademik pilihan). Riwayat karir formal didelegasikan ke tautan LinkedIn di halaman About.
- **Blog (`src/content/blog/*.mdx`):** Arsip tulisan jangka panjang dengan sistem pengelompokan berbasis tag kategori yang minimalis serta perhitungan otomatis waktu baca.

## 2. Skema Metadata (Frontmatter)
### Collection: `work`
- `title` (string): Judul proyek
- `description` (string): Ringkasan 1-2 kalimat tentang masalah & solusi proyek
- `year` (string): Tahun pengerjaan (contoh: '2025')
- `role` (string): Peran dalam proyek (contoh: 'Fullstack Developer', 'UI/UX & Frontend')
- `category` (enum: 'Commercial' | 'Case Study'): Jenis proyek (hindari label 'Tugas Kuliah')
- `stack` (array of strings): Teknologi yang dipakai (contoh: ['Astro', 'TypeScript', 'Tailwind'])
- `liveUrl` (string, opsional): Tautan demo langsung
- `repoUrl` (string, opsional): Tautan repository GitHub (jika publik)
- `featured` (boolean): Penanda tampil di bagian Selected Work halaman Home
- `order` (number): Urutan tampilan proyek

### Collection: `blog`
- `title` (string): Judul artikel
- `description` (string): Ringkasan singkat artikel
- `pubDate` (date): Tanggal publikasi (YYYY-MM-DD)
- `tags` (array of strings): Kategori/topik tulisan (contoh: ['Engineering', 'Catatan'])
- `draft` (boolean, default: false): Jika true, tidak dirender ke halaman publik