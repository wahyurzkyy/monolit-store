# QA Checklist — MONOLIT

Tanggal: 27 November 2026

## Build & Test

- [x] `npm.cmd test` — 62 test lulus.
- [x] `npm.cmd run build` — build sukses, 15 slug produk di-prerender.
- [x] Tidak ada error TypeScript.
- [x] Tidak ada console error di homepage, katalog, PDP, cart, checkout, halaman konten.

## Halaman

- [x] `/` — hero, kategori, new arrivals, campaign, pilihan kami, brand story, lookbook, newsletter.
- [x] `/produk` — 15 produk, search, filter, sort, chip, empty state.
- [x] `/kategori/[slug]` — 5 kategori, filter lain tetap aktif, 404 untuk slug invalid.
- [x] `/produk/[slug]` — 15 PDP, galeri, variant, size guide, accordion, related.
- [x] `/keranjang` — empty state, line, qty, hapus, subtotal, CTA.
- [x] `/checkout` — form validasi, ringkasan, submit WhatsApp/salin.
- [x] `/tentang`, `/kontak`, `/faq`, `/kebijakan/*`, `/syarat-ketentuan`, 404.

## Gambar

- [x] 15 gambar asli dari `images/products/`, terpetakan per SKU.
- [x] Gambar muncul di homepage, katalog, product card, PDP, related, cart.
- [x] Tidak ada broken image di 800px viewport (semua lazy load setelah scroll).
- [x] Aspect ratio 1:1, `object-cover`, tidak distorsi.

## Fungsionalitas

- [x] Search "chaos" → 1 produk.
- [x] Filter kategori topi → 3 produk, CP-03 "Habis".
- [x] Sort harga terendah/tertinggi/nama.
- [x] Add to cart dari PDP dengan ukuran wajib.
- [x] Cart persisten di localStorage, sinkron antar tab.
- [x] Qty dibatasi stok (CP-03 tidak bisa ditambah).
- [x] Checkout validasi field wajib, WA 9–15 digit, kode pos 5 digit.
- [x] Submit dengan nomor kosong → dialog salin pesan dengan format lengkap.
- [x] Size guide dialog buka/tutup via keyboard.

## Responsif

- [x] Tidak ada horizontal overflow pada 800px (`scrollWidth` <= `innerWidth`).
- [x] Grid katalog 2/3/4 kolom.
- [x] Navbar mobile dengan menu full-screen.
- [x] Filter mobile via bottom sheet/dialog.

## Aksesibilitas

- [x] Skip link "Lewati ke konten".
- [x] Focus visible 2px outline.
- [x] Dialog/drawer dengan `role="dialog"`, `aria-modal`, Esc, focus trap, restore focus, lock body scroll.
- [x] Form label + error `aria-describedby`.
- [x] `prefers-reduced-motion` menonaktifkan animasi.

## Catatan

- Kontak (WhatsApp/email/IG/alamat/jam) belum dikonfigurasi; ditampilkan sebagai "Belum dikonfigurasi".
- Newsletter belum terhubung backend; pesan jujur ditampilkan.
- Stok 0 pada CP-03 untuk merepresentasikan state "Habis".
