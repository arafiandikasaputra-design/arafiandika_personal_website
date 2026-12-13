# SETUP

## Prasyarat
- Node.js LTS, VS Code, PowerShell (Windows)
- Gunakan `npm.cmd` / `npx.cmd` untuk menghindari masalah eksekusi skrip PowerShell.

## Instalasi & Menjalankan Lokal
```powershell
cd D:\KERJAAN\WEBSITE_PRIBADI\personal_website
npm.cmd install
npm.cmd run dev      # Buka http://localhost:4321
npm.cmd run build    # Output statis ke ./dist
npm.cmd run preview  # Preview hasil build produksi
```

## Kustomisasi Awal
- Nama, brand, deskripsi, dan menu: `src/consts.ts`
- Domain final: `site` di `astro.config.mjs`
- Warna & font: `@theme` di `src/styles/global.css`