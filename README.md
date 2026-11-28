# MONOLIT — Premium Brutalist Streetwear

Website ecommerce MONOLIT yang dibangun dengan Next.js App Router, TypeScript, dan Tailwind CSS. Seluruh UI menggunakan Bahasa Indonesia. Data produk, kategori, dan konfigurasi kontak disimpan terpisah di folder `src/data` agar mudah dikelola.

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Perintah lain:

```bash
npm run build      # build produksi
npm run start      # jalankan hasil build
npm run test       # unit test (Vitest)
npm run typecheck  # pemeriksaan TypeScript
```

> Di Windows dengan PowerShell, gunakan `npm.cmd` (misalnya `npm.cmd run build`) jika `npm.ps1` diblokir oleh execution policy.

## Struktur

```text
src/
  app/              # route App Router (13 halaman + sitemap/robots)
  components/       # ui, layout, home, product, catalog, cart, checkout
  data/             # products, categories, site, sizeGuide, faq, policies
  hooks/            # useCart, useFocusTrap, useLockBodyScroll
  lib/              # cart, catalog, whatsapp, checkout, format, colors, cn
  types/            # tipe produk dan cart
public/images/products/   # 15 aset WebP yang disajikan via next/image
images/products/          # salinan asli aset
docs/superpowers/         # design doc, implementation plan, progress ledger
```

## Data yang bisa diubah

### Produk

Edit `src/data/products.ts`. Setiap produk memuat:

- `id`, `slug`, `sku`, `name`, `category`
- `description`, `material`, `care`
- `price`, `compareAtPrice` (opsional, untuk harga coret)
- `images` (path ke `public/images/products/...`)
- `colors`, `sizes`, `stock`, `isNew`, `isFeatured`

Jangan mengubah nama file gambar tanpa menyesuaikan folder `public/images/products/`. Test integritas aset akan gagal bila ada file yang hilang.

### Kategori

Edit `src/data/categories.ts`. Slug kategori harus sesuai dengan `CategorySlug` di `src/types/product.ts`.

### Kontak & WhatsApp

Edit `src/data/site.ts`:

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

Nilai kosong ditampilkan sebagai "Belum dikonfigurasi" dan CTA WhatsApp diganti dengan dialog salin pesan. Tidak ada nomor atau akun yang di-hardcode di komponen.

### Ukuran

Edit `src/data/sizeGuide.ts` (tabel S–XL dan catatan).

### FAQ & Kebijakan

Edit `src/data/faq.ts` dan `src/data/policies.ts`.

## Aset gambar

15 gambar produk berasal dari `images/products.zip` dan disalin ke `images/products/<kategori>/` serta `public/images/products/<kategori>/`. Semua gambar WebP 1024×1024, satu per produk, terpetakan ke SKU:

| SKU | File |
|---|---|
| OS-01 | `oversized/os-01-chaos-black.webp` |
| OS-02 | `oversized/os-02-paradox-bone.webp` |
| OS-03 | `oversized/os-03-eternal-charcoal.webp` |
| HD-01 | `hoodie/hd-01-shadow-black.webp` |
| HD-02 | `hoodie/hd-02-believe-cream.webp` |
| HD-03 | `hoodie/hd-03-dreamer-navy.webp` |
| BX-01 | `boxy/bx-01-offline-olive.webp` |
| BX-02 | `boxy/bx-02-reality-beige.webp` |
| BX-03 | `boxy/bx-03-void-black.webp` |
| CP-01 | `cap/cp-01-no-future-black.webp` |
| CP-02 | `cap/cp-02-thrive-khaki.webp` |
| CP-03 | `cap/cp-03-hustle-navy.webp` |
| TB-01 | `tote/tb-01-carry-vibe-black.webp` |
| TB-02 | `tote/tb-02-daily-natural.webp` |
| TB-03 | `tote/tb-03-rebirth-olive.webp` |

Gambar adalah aset konsep studio (flat-lay), bukan foto model. Hero, campaign, dan lookbook menggunakan crop editorial dari aset yang ada. Jika file gambar tidak ditemukan, test integritas aset gagal dan melaporkan path yang hilang.

## Fitur

- Beranda editorial dengan hero, kategori, new arrivals, campaign, pilihan kami, brand story, lookbook, newsletter.
- Katalog dengan pencarian, filter (kategori, harga, ukuran, warna, ketersediaan), sorting, chip filter aktif, empty state. State filter tersimpan di URL.
- Halaman kategori dengan katalog terkunci.
- Detail produk dengan galeri zoom, pemilihan ukuran wajib, stok, size guide, accordion, produk terkait, JSON-LD Product.
- Keranjang persisten di localStorage dengan sinkron antar tab.
- Checkout tanpa payment gateway: validasi klien dan deep link WhatsApp; fallback salin pesan bila nomor belum diatur.
- Halaman Tentang, Kontak, FAQ, kebijakan, syarat & ketentuan, 404.
- SEO: metadata per halaman, sitemap, robots, JSON-LD Organization & Product.
- Aksesibilitas: skip link, focus visible, dialog/drawer dengan focus trap dan Esc, reduced motion.

## Catatan kejujuran

- Tidak ada payment gateway. Pembayaran dikonfirmasi manual via WhatsApp.
- Newsletter memvalidasi email lalu menyatakan bahwa backend belum ada.
- Tidak ada klaim "best seller" — diganti "Pilihan Kami".
- Kontak yang belum diatur ditampilkan sebagai "Belum dikonfigurasi", bukan data karangan.
- Stok 0 (CP-03) ditampilkan sebagai "Habis" dan tombol tambah ke keranjang dinonaktifkan.

## Testing

```bash
npm run test   # 62 unit test
npm run build  # build produksi
```

Test mencakup format rupiah, filter/sort/search katalog, cart reducer, WhatsApp message builder, validasi checkout, dan integritas 15 gambar.

## Deployment

Target Node/Vercel standar (bukan static export). Set `NEXT_PUBLIC_SITE_URL` ke domain produksi untuk metadata, sitemap, dan JSON-LD. Isi `src/data/site.ts` sebelum publikasi.
# monolit-store
