# MONOLIT — Design Document

**Tanggal:** 27 November 2026
**Status:** Disetujui untuk implementasi
**Brand:** MONOLIT — Premium Brutalist Streetwear
**Bahasa UI:** Indonesia

---

## 1. Intent

Membangun website ecommerce MONOLIT yang terasa seperti brand fashion independen premium, bukan template toko online. Website harus menjual 15 produk DROP 01 sekaligus menjadi identitas digital brand: tegas, minimal, editorial, dan jujur soal apa yang belum terhubung (pembayaran, newsletter, kontak).

**Why:** MONOLIT menjual pakaian dengan siluet oversized/boxy dan desain grafis kuat. Calon pembeli perlu melihat kualitas bahan, potongan, dan karakter brand sebelum membeli. Website adalah katalog sekaligus lookbook.

## 2. Goals

- 13 halaman PRD lengkap dan dapat diakses.
- 15 produk dengan gambar asli dari `images/products/`, terpetakan tepat per SKU.
- Search, filter, sorting, cart persisten, checkout WhatsApp benar-benar berfungsi.
- Desain premium brutalist yang konsisten di mobile, tablet, desktop.
- Build bersih, tanpa broken image/link, tanpa tombol palsu.
- Mudah dikembangkan: data produk terpisah dari UI, config kontak satu pintu.

## 3. Non-goals (MVP)

- Payment gateway, backend order, autentikasi, admin panel.
- Newsletter backend.
- Bundling (fitur opsional PRD).
- Wishlist (fitur opsional PRD).
- Analytics pihak ketiga.
- Foto model/lookbook baru hasil generasi AI.

## 4. Anti-goals

- Tampilan template ecommerce generik (card rounded, gradient ungu, hero slider).
- Klaim "best seller", "gratis ongkir", atau diskon yang tidak berasal dari data.
- Nomor WhatsApp/email/Instagram karangan.
- Tombol yang tidak melakukan apa pun.
- Animasi berlebihan atau layout padat.

## 5. Constraints

- Next.js App Router + TypeScript + Tailwind CSS + Lucide.
- Data produk statis di `src/data`, bukan hardcode di komponen.
- Cart di React Context + `localStorage`.
- Checkout via `wa.me`; pembayaran dikonfirmasi manual.
- Aset gambar: 15 WebP 1024×1024, satu per produk, berasal dari `images/products.zip`.
- Node 26 / npm 11 di Windows; PowerShell memblokir `npm.ps1`, gunakan `npm.cmd`.
- Tidak ada kredensial atau API key.

## 6. Pendekatan yang Dipilih

1. **Next.js App Router, static product data, localStorage cart.**
   Alternatif Vite SPA ditolak karena SEO katalog lemah. Supabase ditolak karena MVP tidak butuh backend dan tidak ada kredensial.
2. **Aset yang ada, di-art-direct.** Tidak membuat foto model AI baru. Hero, campaign, lookbook memakai crop editorial dari 15 foto studio. Ini jujur dan konsisten dengan aset konsep.
3. **WhatsApp deep link dari satu config.** Tanpa nomor, CTA berubah menjadi dialog ringkasan pesanan yang bisa disalin — tetap berfungsi, tidak menampilkan nomor palsu.
4. **Newsletter dengan status jujur.** Form memvalidasi email lalu menyatakan bahwa belum ada backend dan email tidak disimpan.
5. **Best seller diganti "Pilihan Kami".** Tidak ada data penjualan, jadi tidak ada klaim palsu.

## 7. Identitas Visual

### 7.1 Token warna

| Token | Hex | Pemakaian |
|---|---|---|
| `ink` | `#111111` | Background gelap, teks utama |
| `bone` | `#F2F0EB` | Background utama terang |
| `paper` | `#FFFFFF` | Permukaan card |
| `charcoal` | `#272727` | Section gelap sekunder |
| `concrete` | `#8A8A8A` | Teks sekunder |
| `lime` | `#B8FF47` | Accent, hover, badge aktif |
| `line` | `#D8D8D8` | Border |

Lime maksimal untuk satu elemen fokus per layar. Tidak ada gradient dekoratif.

### 7.2 Tipografi

- **Display:** Anton (condensed, uppercase, tracking rapat) — headline, nama produk, angka section.
- **Body:** Inter — paragraf, label form, navigasi.
- **Mono:** JetBrains Mono — SKU, kategori, metadata, badge, tombol kecil.

Skala display memakai `clamp()`: hero `clamp(3.5rem, 11vw, 9.5rem)`, section `clamp(2.5rem, 6vw, 5rem)`. Body 15–17px, line-height 1.6. Tidak ada font di bawah 12px.

### 7.3 Layout & tekstur

- Container maksimal 1440px, gutter 20px mobile / 32px tablet / 48px desktop.
- Grid 2 kolom mobile, 3 tablet, 4 desktop untuk katalog.
- Sudut tajam (radius 0–2px). Garis 1px `line` sebagai pemisah section.
- Section padding `clamp(64px, 8vw, 120px)`.
- Grain halus via overlay SVG noise opacity 0.035, `pointer-events-none`.
- Nomor section mono (`01 — KOLEKSI`) dan label vertikal untuk kesan editorial.
- Layout asimetris: hero split 7/5, kategori 2 besar + 3 kecil, lookbook masonry.

### 7.4 Motion

- Fade/slide-up saat masuk viewport (IntersectionObserver, 400ms, ease-out).
- Hover gambar produk: scale 1.03 + overlay "LIHAT" (desktop).
- Drawer/dialog: 220ms translate + fade.
- Tombol: 150ms warna/translate.
- Semua dibungkus `prefers-reduced-motion: reduce` → tanpa transform/opacity animation.

## 8. Arsitektur

```text
src/
  app/
    layout.tsx, page.tsx, globals.css
    produk/page.tsx, produk/[slug]/page.tsx
    kategori/[slug]/page.tsx
    keranjang/page.tsx
    checkout/page.tsx
    tentang/page.tsx
    kontak/page.tsx
    faq/page.tsx
    kebijakan/pengiriman|pengembalian|privasi/page.tsx
    syarat-ketentuan/page.tsx
    sitemap.ts, robots.ts, not-found.tsx
  components/
    layout/  AnnouncementBar, Navbar, MobileMenu, Footer, CartDrawer, SearchDialog
    home/    Hero, CategoryGrid, ProductRail, CampaignBanner, BrandStory, Lookbook, Newsletter
    product/ ProductCard, ProductGrid, ProductGallery, VariantPicker, SizeGuideDialog, RelatedProducts
    catalog/ CatalogView, FilterPanel, SortSelect, ActiveFilters
    cart/    CartLine, CartSummary, QuantityStepper
    checkout/CheckoutForm, OrderSummary
    ui/      Button, Badge, Container, SectionHeading, Accordion, Dialog, Reveal, Price, EmptyState
  data/      products.ts, categories.ts, site.ts, sizeGuide.ts, faq.ts, policies.ts
  hooks/     useCart, useMediaQuery, useLockBodyScroll, useReveal
  lib/       cart.ts, catalog.ts, whatsapp.ts, format.ts, cn.ts, analytics.ts (no-op)
  types/     product.ts, cart.ts
```

**Prinsip:** satu file satu tanggung jawab; komponen server secara default, `"use client"` hanya untuk interaksi; data tidak pernah diimpor langsung oleh kartu produk individual.

## 9. Data Produk & Pemetaan Gambar

Path: `public/images/products/<kategori>/<file>.webp`.

| SKU | Slug | Nama | Kategori | Warna | Harga | File |
|---|---|---|---|---|---|---|
| OS-01 | `chaos-oversized-tee` | Chaos Oversized Tee | oversized | Hitam | 149.000 | `oversized/os-01-chaos-black.webp` |
| OS-02 | `paradox-oversized-tee` | Paradox Oversized Tee | oversized | Bone | 139.000 | `oversized/os-02-paradox-bone.webp` |
| OS-03 | `eternal-oversized-tee` | Eternal Oversized Tee | oversized | Abu Gelap | 159.000 | `oversized/os-03-eternal-charcoal.webp` |
| HD-01 | `shadow-hoodie` | Shadow Hoodie | hoodie | Hitam | 279.000 | `hoodie/hd-01-shadow-black.webp` |
| HD-02 | `believe-hoodie` | Believe Hoodie | hoodie | Krem | 299.000 | `hoodie/hd-02-believe-cream.webp` |
| HD-03 | `dreamer-hoodie` | Dreamer Hoodie | hoodie | Navy | 289.000 | `hoodie/hd-03-dreamer-navy.webp` |
| BX-01 | `offline-boxy-tee` | Offline Boxy Tee | boxy | Olive | 129.000 | `boxy/bx-01-offline-olive.webp` |
| BX-02 | `reality-boxy-tee` | Reality Boxy Tee | boxy | Beige | 119.000 | `boxy/bx-02-reality-beige.webp` |
| BX-03 | `void-boxy-tee` | Void Boxy Tee | boxy | Hitam | 139.000 | `boxy/bx-03-void-black.webp` |
| CP-01 | `no-future-cap` | No Future Cap | topi | Hitam | 99.000 | `cap/cp-01-no-future-black.webp` |
| CP-02 | `thrive-cap` | Thrive Cap | topi | Khaki | 109.000 | `cap/cp-02-thrive-khaki.webp` |
| CP-03 | `hustle-cap` | Hustle Cap | topi | Navy | 89.000 | `cap/cp-03-hustle-navy.webp` |
| TB-01 | `carry-the-vibe-tote` | Carry The Vibe Tote | tote | Hitam | 79.000 | `tote/tb-01-carry-vibe-black.webp` |
| TB-02 | `daily-essentials-tote` | Daily Essentials Tote | tote | Natural | 69.000 | `tote/tb-02-daily-natural.webp` |
| TB-03 | `rebirth-tote` | Rebirth Tote | tote | Olive | 89.000 | `tote/tb-03-rebirth-olive.webp` |

Detail data:
- Ukuran kaos/hoodie: S, M, L, XL. Topi/tote: All Size.
- `compareAtPrice` hanya pada OS-01 (179.000), HD-02 (349.000), TB-03 (109.000) sebagai harga peluncuran — berasal dari data, bukan countdown palsu.
- Stok: 7–30 per produk; CP-03 stok 0 untuk merepresentasikan state "Habis" secara jujur.
- `isNew`: OS-01, OS-02, OS-03, HD-02, BX-01, TB-01.
- `isFeatured` ("Pilihan Kami"): OS-01, HD-01, CP-01, TB-03.
- Semua gambar punya alt text spesifik: `"<Nama> warna <warna>, tampak depan"`.

Jika file tidak ditemukan saat build/test, test integritas aset gagal dan melaporkan path yang hilang.

## 10. Halaman & Perilaku

### 10.1 Beranda
Announcement marquee → navbar sticky → hero split editorial (foto OS-01, headline "BUKAN SEKADAR PAKAIAN.", 2 CTA, badge DROP 01) → 5 kategori (grid asimetris) → New Arrivals (4 produk) → campaign "OWN YOUR SPACE" → Pilihan Kami (4 produk) → brand story → lookbook crop grid → newsletter → footer.

### 10.2 Katalog `/produk`
Search (nama, kategori, SKU, warna), filter kategori/harga/ukuran/warna/ketersediaan, sort terbaru/harga/naik/turun/nama, chip filter aktif, reset, empty state. State filter disimpan di URL query. Mobile memakai bottom sheet filter. Grid 2/3/4.

### 10.3 Kategori `/kategori/[slug]`
Header kategori + deskripsi + jumlah produk, lalu katalog terkunci pada kategori tersebut (filter lain tetap bisa dipakai). 404 untuk slug tidak dikenal.

### 10.4 Detail Produk `/produk/[slug]`
Breadcrumb, galeri 1:1 dengan zoom/lightbox dan navigasi keyboard, nama, SKU, harga, warna, ukuran (wajib), stok, quantity, add to cart, size guide dialog, accordion material/perawatan/pengiriman, CTA WhatsApp, related products (kategori sama, lalu produk lain). JSON-LD Product. `generateStaticParams` untuk 15 slug.

### 10.5 Keranjang
Halaman dan drawer berbagi state. Ubah qty (dibatasi stok), hapus, subtotal, info ongkir manual, lanjut belanja, checkout. Empty state dengan CTA katalog. Persist di localStorage, aman terhadap hydration mismatch, item tak dikenal dibuang.

### 10.6 Checkout
Form nama, WhatsApp, alamat, kota, kecamatan, kode pos, catatan + ringkasan. Validasi klien: wajib, nomor WA 9–15 digit, kode pos 5 digit. Submit membentuk pesan WhatsApp; jika nomor config kosong, tampilkan dialog ringkasan + tombol salin. Tidak ada pembayaran palsu; copy menjelaskan konfirmasi manual.

### 10.7 Tentang
Hero, narasi MONOLIT, filosofi, visi, misi, nilai, grid visual produk, CTA.

### 10.8 Kontak
Kartu WhatsApp/email/Instagram/alamat/jam operasional dari config. Nilai kosong ditampilkan sebagai "Belum dikonfigurasi" dengan penjelasan, bukan data karangan. CTA WhatsApp memakai pesan umum.

### 10.9 FAQ
Accordion 10 pertanyaan: cara pesan, ukuran, pengiriman, pembayaran, pengembalian, produk, stok, perawatan, diskon, kontak.

### 10.10 Kebijakan
Pengiriman, pengembalian, privasi, syarat & ketentuan — konten Indonesia nyata, tanggal berlaku, tanpa klaim yang tidak bisa dipenuhi.

## 11. Cart & Checkout

- Line identity: `productId::size::color`.
- Cart menyimpan `{ productId, size, color, qty }`; harga/nama/gambar diturunkan dari data produk agar tidak bisa dimanipulasi.
- Qty dibatasi `min(stock, 20)`; produk stok 0 tidak bisa ditambah.
- Subtotal = Σ harga × qty. Ongkir = "dikonfirmasi via WhatsApp", total = subtotal.
- Pesan WhatsApp mengikuti format PRD (produk, SKU, warna, ukuran, jumlah, harga, subtotal, data pengiriman, catatan).
- Nomor dinormalisasi ke digit dan prefix `62`.

## 12. Config Kontak

`src/data/site.ts`:

```ts
export const site = {
  name: "MONOLIT",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  whatsapp: "", // isi "628xxxxxxxxxx"
  email: "",
  instagram: "",
  address: "",
  hours: "",
};
```

Semua komponen membaca dari sini. Tidak ada nomor/akun yang di-hardcode.

## 13. SEO, Accessibility, Performance

- Metadata unik per halaman, `metadataBase`, Open Graph memakai gambar produk 1024×1024, canonical.
- `sitemap.ts` (statis + 15 produk + 5 kategori), `robots.ts`, JSON-LD Product & Organization.
- HTML semantik, skip link, focus visible, alt text, label form, dialog/drawer dengan focus trap + Esc, `aria-live` untuk update cart, kontras AA.
- `next/image` dengan `sizes` tepat, `priority` hanya hero, `loading="lazy"` default, aspect 1:1 `object-cover`.
- Font via `next/font` (self-host), `display: swap`.
- Tidak ada library animasi berat; CSS + IntersectionObserver.

## 14. Kejujuran & Fallback

| Fitur | Kondisi | Perilaku |
|---|---|---|
| WhatsApp | nomor kosong | Dialog ringkasan pesanan + salin; label "Nomor WhatsApp belum diatur" |
| Newsletter | tanpa backend | Validasi email, lalu pesan bahwa belum tersimpan |
| Kontak | field kosong | "Belum dikonfigurasi" + lokasi config |
| Best seller | tanpa data penjualan | Label "Pilihan Kami" |
| Diskon | `compareAtPrice` ada | Badge "DISKON" + harga coret |
| Stok 0 | stok 0 | Badge "HABIS", add to cart disabled |
| Pembayaran | tanpa gateway | Konfirmasi manual via WhatsApp |

## 15. Testing & Definition of Done

- Unit (Vitest): format rupiah, filter/sort/search, cart reducer, WhatsApp message builder, validasi checkout, integritas 15 gambar.
- Build: `npm.cmd run build` tanpa error/warning fatal.
- Browser: homepage, katalog, filter, search, PDP, add to cart, refresh, cart, checkout, semua halaman statis, mobile 390px & desktop 1440px.
- Tidak ada broken image/link, tidak ada horizontal overflow, tidak ada console error.
- README berisi cara jalan, struktur data, cara mengganti nomor/kontak, dan catatan aset konsep.

## 16. Yang Diserahkan ke Builder

- Nada copy spesifik per section selama konsisten dengan identitas.
- Nilai stok, `isNew`, `isFeatured`, dan `compareAtPrice` boleh disesuaikan selama tetap di data.
- Detail implementasi komponen (nama internal, pembagian file) selama mengikuti struktur dan interface di atas.
- Konten kebijakan/FAQ boleh ditulis ulang selama akurat dan tidak menjanjikan hal yang tidak ada.
