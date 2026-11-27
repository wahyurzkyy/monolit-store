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


## Tasks (completed)

- [x] Task 1: Foundation, design tokens, app shell.
- [x] Task 2: Tipe, data produk, integritas aset (15 gambar).
- [x] Task 3: Logika murni cart, katalog, WhatsApp, validasi (62 test).
- [x] Task 4: UI primitives, layout, cart provider, overlays.
- [x] Task 5: Homepage lengkap.
- [x] Task 6: Katalog, search, filter, sort, halaman kategori.
- [x] Task 7: Detail produk (galeri, variant, size guide, accordion, related, JSON-LD).
- [x] Task 8: Halaman keranjang dan persistensi.
- [x] Task 9: Checkout dan WhatsApp (fallback salin pesan).
- [x] Task 10: Tentang, kontak, FAQ, kebijakan, syarat & ketentuan, 404.
- [x] Task 11: SEO (metadata, sitemap, robots, JSON-LD), aksesibilitas, performance.
- [x] Task 12: QA, visual review, README.

## Hasil QA

- Build: sukses, 15 PDP di-prerender.
- Test: 62/62 lulus.
- Browser: homepage, katalog, PDP, cart, checkout, konten - tanpa console error; tanpa broken image setelah scroll.
- Kontak belum dikonfigurasi: ditampilkan jujur.
