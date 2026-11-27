# MONOLIT — Execution Ledger

Plan: `docs/superpowers/plans/2026-11-27-monolit-store.md`

## Rulings

- **Build nature:** Ini build konsep/prototipe dengan data contoh dari PRD, bukan toko live. Kebijakan/FAQ ditulis realistis namun netral; README menandai bahwa syarat komersial dan spesifikasi produk wajib diverifikasi pemilik sebelum publikasi. Cost if wrong: pemilik perlu menyesuaikan copy kebijakan.
- **Spesifikasi produk:** Material/Perawatan diisi spesifikasi wajar DROP 01 (cotton heavyweight, cold wash) tanpa klaim GSM yang tidak diverifikasi. Tabel ukuran memakai data PRD + catatan toleransi. README menandai verifikasi. Cost if wrong: spesifikasi perlu dikoreksi.
- **Deployment:** Target Node/Vercel standar, bukan static export. `next/image` optimization aktif. `site.url` dari env dengan fallback localhost. Cost if wrong: perlu ubah config bila target static.
- **Stok:** Mengikuti model PRD `stock: number` per produk, tetapi qty agregat semua ukuran dalam cart dibatasi stok produk untuk mencegah oversell. Cost if wrong: pembatasan per ukuran belum ada.
- **Format WhatsApp:** Ditentukan dari PRD di percakapan (tidak ada file PRD di workspace). Cost if wrong: format pesan perlu disesuaikan.
- **Dependency:** Tidak menambah Radix/headless UI. Dialog, drawer, focus trap ditulis sendiri. Cost if wrong: perlu hardening aksesibilitas tambahan.
- **Builder check:** 6 pertanyaan dijawab di atas; tidak ada yang memblokir.

## Tasks

