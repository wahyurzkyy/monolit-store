# MONOLIT Store Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Membangun website ecommerce MONOLIT — Premium Brutalist Streetwear — dengan 15 produk, katalog yang benar-benar berfungsi, cart persisten, checkout WhatsApp, dan 13 halaman sesuai PRD.

**Architecture:** Next.js App Router dengan data produk statis di `src/data`, komponen server sebagai default dan client hanya untuk interaksi. Cart memakai React Context + localStorage dengan fungsi murni yang diuji terpisah. Checkout membentuk deep link `wa.me` dari satu config kontak, dengan fallback salin pesan bila nomor belum diisi.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Lucide React, Vitest.

**Spec:** `docs/superpowers/specs/2026-11-27-monolit-store-design.md`

## Global Constraints

- Seluruh UI berbahasa Indonesia; Inggris hanya untuk nama brand/produk/koleksi.
- Palet: `#111111`, `#F2F0EB`, `#FFFFFF`, `#272727`, `#8A8A8A`, `#B8FF47`, `#D8D8D8`. Lime hanya sebagai accent terbatas.
- Font: Anton (display), Inter (body), JetBrains Mono (metadata), via `next/font`.
- 15 produk, 5 kategori, gambar `public/images/products/<kategori>/<file>.webp`, rasio 1:1, `next/image`, `object-cover`.
- Tidak ada nomor WhatsApp/email/Instagram karangan. Semua dari `src/data/site.ts`.
- Tidak ada payment gateway, backend order, newsletter backend, admin, bundling, atau wishlist.
- Tidak ada tombol tanpa aksi. Tidak ada klaim best seller/gratis ongkir/diskon di luar data.
- Mobile-first, tanpa horizontal overflow pada 390px.
- `npm.cmd` dipakai karena PowerShell memblokir `npm.ps1`.
- Semua animasi menghormati `prefers-reduced-motion`.
- Setiap task diakhiri commit.

## Review Focus

1. Cart localStorage berisi produk yang sudah tidak ada / JSON rusak → cart harus sanitize dan tidak crash.
2. Qty melebihi stok atau produk stok 0 → qty di-clamp, add to cart disabled, badge "HABIS".
3. Nomor WhatsApp kosong/tidak valid → fallback dialog salin pesan, tidak pernah membuka `wa.me/` kosong.
4. URL langsung dengan slug/filter tidak valid → 404 atau empty state, bukan crash.
5. Drawer/dialog di mobile → Esc menutup, fokus terkurung, body tidak scroll, tidak ada overflow horizontal.

---

### Task 1: Foundation, Design Tokens, dan App Shell

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `.gitignore`, `vitest.config.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `src/app/page.tsx`, `src/app/not-found.tsx`, `src/lib/cn.ts`
- Create: `public/images/products/**` (salin dari `images/products/**`)

**Interfaces:**
- Produces: class helper `cn(...classes: Array<string | false | null | undefined>): string`
- Produces: CSS variables `--color-ink`, `--color-bone`, `--color-paper`, `--color-charcoal`, `--color-concrete`, `--color-lime`, `--color-line`; Tailwind theme mapping `bg-ink`, `text-bone`, `border-line`, dll.
- Produces: font variables `--font-display`, `--font-body`, `--font-mono` lewat `next/font`.

- [ ] **Step 1: Inisialisasi git dan package.json**

```json
{
  "name": "monolit-store",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "lucide-react": "^1.82.0",
    "next": "^16.4.6",
    "react": "^19.3.1",
    "react-dom": "^19.3.1"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4.3.5",
    "@types/node": "^24.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "tailwindcss": "^4.3.5",
    "typescript": "^5.9.0",
    "vitest": "^5.1.2"
  }
}
```

Run: `git init`, `npm.cmd install`.

- [ ] **Step 2: Konfigurasi TypeScript, Next, PostCSS, Vitest**

`tsconfig.json` memakai `strict: true`, path alias `@/* -> ./src/*`, plugin `next`. `next.config.ts` minimal dengan `images: { formats: ["image/avif", "image/webp"] }`. `vitest.config.ts` memakai environment `node`, include `src/**/*.test.ts`.

- [ ] **Step 3: Design tokens dan base styles di `globals.css`**

Tulis `@import "tailwindcss";`, `@theme` dengan warna/font/spacing, base `body` (bone background, ink text, antialiased), selection lime, focus-visible outline 2px ink offset 2px, grain overlay class, reduced-motion reset. Tidak ada gradient dekoratif.

- [ ] **Step 4: Root layout dengan font dan metadata dasar**

`layout.tsx` memuat Anton (`weight: "400"`), Inter (variable), JetBrains Mono (`weight: ["400","500"]`), `metadata` title template `%s — MONOLIT`, description Indonesia, `metadataBase` dari `site.url`. Body minimal: skip link + `{children}`.

- [ ] **Step 5: Placeholder home sementara dan 404**

`page.tsx` sementara hanya `<main className="p-20"><h1 className="font-display text-7xl">MONOLIT</h1></main>` agar build bisa diverifikasi. `not-found.tsx` dengan CTA kembali ke beranda.

- [ ] **Step 6: Salin 15 gambar ke `public/images/products/<kategori>/`**

Verifikasi jumlah file = 15 dan nama sama dengan tabel spec.

- [ ] **Step 7: Verifikasi build**

Run: `npm.cmd run build`
Expected: build sukses, tidak ada error TypeScript.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "chore: scaffold MONOLIT Next.js app and design tokens"
```

---

### Task 2: Tipe, Data Produk, dan Integritas Aset

**Files:**
- Create: `src/types/product.ts`, `src/data/products.ts`, `src/data/categories.ts`, `src/data/site.ts`, `src/data/sizeGuide.ts`, `src/lib/format.ts`, `src/lib/format.test.ts`, `src/data/products.test.ts`

**Interfaces:**
- Produces:
```ts
type CategorySlug = "oversized" | "hoodie" | "boxy" | "topi" | "tote";
type Product = {
  id: string; slug: string; name: string; category: CategorySlug;
  description: string; price: number; compareAtPrice?: number;
  images: string[]; colors: string[]; sizes: string[];
  stock: number; sku: string; isNew?: boolean; isFeatured?: boolean;
  material: string; care: string;
};
type Category = { slug: CategorySlug; name: string; shortName: string; description: string; image: string };
```
- Produces: `products: Product[]` (15 item), `getProductBySlug(slug: string): Product | undefined`, `getProductsByCategory(category: CategorySlug): Product[]`, `categories: Category[]`, `getCategory(slug: string): Category | undefined`, `site`, `sizeGuide`, `formatRupiah(value: number): string`.

- [ ] **Step 1: Tulis test format rupiah**

```ts
expect(formatRupiah(149000)).toBe("Rp149.000");
expect(formatRupiah(0)).toBe("Rp0");
```

- [ ] **Step 2: Jalankan test, pastikan gagal**

Run: `npm.cmd test -- src/lib/format.test.ts`
Expected: FAIL karena modul belum ada.

- [ ] **Step 3: Implementasi `formatRupiah`**

Gunakan `Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 })` lalu normalisasi spasi non-breaking menjadi spasi biasa.

- [ ] **Step 4: Tulis test integritas data & aset**

```ts
expect(products).toHaveLength(15);
expect(new Set(products.map(p => p.id)).size).toBe(15);
expect(new Set(products.map(p => p.slug)).size).toBe(15);
for (const product of products) {
  expect(product.images).toHaveLength(1);
  const file = path.join(process.cwd(), "public", product.images[0]);
  expect(fs.existsSync(file), `Gambar hilang: ${product.images[0]}`).toBe(true);
}
```

- [ ] **Step 5: Isi 15 produk persis sesuai tabel spec**

Harga, warna, stok, badge, slug, dan path gambar mengikuti spec. Deskripsi Indonesia spesifik per produk (bahan heavyweight cotton, potongan, detail grafis). Tidak ada lorem ipsum.

- [ ] **Step 6: Isi kategori, config situs, dan size guide**

`site.ts` dengan `whatsapp: ""`, `email: ""`, `instagram: ""`, `address: ""`, `hours: ""`. `sizeGuide.ts` berisi tabel S–XL untuk kaos/hoodie dan catatan toleransi ±1–2 cm.

- [ ] **Step 7: Jalankan test**

Run: `npm.cmd test`
Expected: PASS semua.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: add product data, site config, and asset integrity tests"
```

---

### Task 3: Logika Murni Cart, Katalog, WhatsApp, dan Validasi

**Files:**
- Create: `src/types/cart.ts`, `src/lib/cart.ts`, `src/lib/cart.test.ts`, `src/lib/catalog.ts`, `src/lib/catalog.test.ts`, `src/lib/whatsapp.ts`, `src/lib/whatsapp.test.ts`, `src/lib/checkout.ts`, `src/lib/checkout.test.ts`

**Interfaces:**
- Produces:
```ts
type CartLine = { productId: string; size: string; color: string; qty: number };
lineKey(line: CartLine): string
addLine(lines: CartLine[], next: CartLine, stock: number): CartLine[]
updateQty(lines: CartLine[], key: string, qty: number, stock: number): CartLine[]
removeLine(lines: CartLine[], key: string): CartLine[]
cartCount(lines: CartLine[]): number
cartSubtotal(lines: CartLine[], products: Product[]): number
sanitizeCart(raw: unknown, products: Product[]): CartLine[]

type SortKey = "terbaru" | "harga-asc" | "harga-desc" | "nama";
type CatalogFilters = { q?: string; category?: CategorySlug; minPrice?: number; maxPrice?: number; sizes?: string[]; colors?: string[]; inStock?: boolean };
filterProducts(products: Product[], filters: CatalogFilters): Product[]
sortProducts(products: Product[], sort: SortKey): Product[]
searchProducts(products: Product[], query: string): Product[]

buildOrderMessage(input: { lines: CartLine[]; products: Product[]; customer: CheckoutInput }): string
buildProductMessage(product: Product, size: string, qty: number): string
normalizePhone(raw: string): string
waUrl(phone: string, message: string): string | null

type CheckoutInput = { name: string; whatsapp: string; address: string; city: string; district: string; postalCode: string; note?: string };
validateCheckout(input: CheckoutInput): Partial<Record<keyof CheckoutInput, string>>
```

- [ ] **Step 1: Tulis test cart (termasuk data korup)**

Kasus: add line baru, add line sama menambah qty, qty di-clamp ke stok, update qty 0 menghapus, remove, subtotal, sanitize membuang productId tak dikenal dan qty negatif/NaN.

- [ ] **Step 2: Tulis test katalog**

Kasus: search "chaos" menemukan OS-01, search SKU "HD-01" menemukan hoodie, search "hitam" menemukan semua produk hitam, filter kategori + harga + inStock, sort harga asc/desc/nama, filter kosong mengembalikan semua.

- [ ] **Step 3: Tulis test WhatsApp dan validasi checkout**

Kasus: pesan memuat nama produk, SKU, warna, ukuran, jumlah, harga, subtotal, dan data pengiriman; `normalizePhone("0812-3456-7890") === "6281234567890"`; `waUrl("", msg) === null`; validasi menolak nama kosong, WA < 9 digit, kode pos bukan 5 digit.

- [ ] **Step 4: Implementasikan semua fungsi murni**

Tanpa akses DOM/localStorage di `lib`. `waUrl` hanya mengembalikan URL bila nomor minimal 10 digit setelah normalisasi.

- [ ] **Step 5: Jalankan seluruh test**

Run: `npm.cmd test`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add tested cart, catalog, whatsapp, and checkout logic"
```

---

### Task 4: UI Primitives, Layout, dan Cart Provider

**Files:**
- Create: `src/components/ui/{Button,Badge,Container,SectionHeading,Accordion,Dialog,Drawer,Price,EmptyState,Reveal}.tsx`
- Create: `src/components/layout/{AnnouncementBar,Navbar,MobileMenu,Footer,CartDrawer,SearchDialog}.tsx`
- Create: `src/hooks/useCart.tsx`, `src/hooks/useLockBodyScroll.ts`, `src/hooks/useReveal.ts`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Consumes: `cn`, `formatRupiah`, `products`, `categories`, `site`, `CartLine` helpers.
- Produces: `<CartProvider>` dengan `useCart(): { lines, addItem, updateQty, removeItem, clearCart, count, subtotal, isOpen, openCart, closeCart }`.
- Produces: `<Button variant="primary"|"outline"|"ghost"|"lime" size="sm"|"md"|"lg">`, `<Badge tone="new"|"sale"|"featured"|"soldout">`, `<Price value compareAt?>`.

- [ ] **Step 1: Implementasi primitives**

Button memakai `<button>`/`<Link>` sesuai `href`; focus-visible jelas; tidak ada `onClick` kosong. Dialog/Drawer memakai portal, `role="dialog"`, `aria-modal`, Esc, focus trap sederhana, restore focus, lock body scroll. Accordion memakai `<details>`/`<summary>` atau tombol dengan `aria-expanded`.

- [ ] **Step 2: Implementasi CartProvider**

Baca localStorage setelah mount (hindari hydration mismatch), sanitize dengan daftar produk, tulis setiap perubahan, `storage` event listener untuk sinkron antar tab. Qty dibatasi stok. `subtotal` diturunkan dari data produk.

- [ ] **Step 3: Implementasi AnnouncementBar, Navbar, MobileMenu**

Navbar sticky, logo wordmark MONOLIT, link Beranda/Produk/Kategori/Tentang/Kontak, ikon search + cart dengan count. Mobile: hamburger, logo, search, cart. Menu mobile full-screen dengan kategori dan focus management.

- [ ] **Step 4: Implementasi SearchDialog dan CartDrawer**

Search live maksimal 6 hasil (nama/kategori/SKU/warna), Enter menuju `/produk?q=`, Esc menutup, empty state. CartDrawer menampilkan line, qty stepper, hapus, subtotal, CTA checkout, empty state.

- [ ] **Step 5: Implementasi Footer**

Logo, deskripsi, navigasi, kategori, kontak config (dengan state belum diatur), sosial, link kebijakan, copyright tahun berjalan.

- [ ] **Step 6: Verifikasi build dan keyboard**

Run: `npm.cmd run build`. Buka halaman, tes Tab/Esc pada search dan cart drawer.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add UI primitives, layout shell, cart provider, and overlays"
```

---

### Task 5: Homepage Lengkap

**Files:**
- Create: `src/components/home/{Hero,CategoryGrid,ProductRail,CampaignBanner,BrandStory,Lookbook,Newsletter}.tsx`
- Create: `src/components/product/ProductCard.tsx`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `products`, `categories`, `ProductCard`, `Reveal`, `Container`, `SectionHeading`, `Button`.
- Produces: `<ProductCard product={Product} priority?: boolean />` yang dipakai ulang di katalog, related, cart recommendations.

- [ ] **Step 1: Implementasi ProductCard**

Gambar 1:1 `next/image` dengan `sizes` responsif, nama, harga (+ harga coret), warna, badge dari data, quick add (menambah ukuran pertama yang tersedia; bila perlu ukuran, arahkan ke PDP), sold-out state, hover zoom desktop.

- [ ] **Step 2: Implementasi Hero**

Split 7/5: headline "BUKAN SEKADAR PAKAIAN.", subcopy, CTA "Jelajahi Koleksi" + "Lihat Produk Terbaru", badge DROP 01, foto OS-01 `priority`, metadata mono, grain.

- [ ] **Step 3: Implementasi CategoryGrid**

5 kategori, layout asimetris (2 besar + 3 kecil), gambar dari produk kategori, nama, deskripsi pendek, CTA, hover reveal.

- [ ] **Step 4: Implementasi ProductRail**

Section "NEW ARRIVALS" (4 `isNew`) dan "PILIHAN KAMI" (4 `isFeatured`), grid 2/4, link "Lihat Semua".

- [ ] **Step 5: Implementasi CampaignBanner, BrandStory, Lookbook**

Campaign "OWN YOUR SPACE" full-bleed gelap dengan crop produk dan CTA. BrandStory split dengan kutipan besar. Lookbook grid asimetris 6 crop produk dengan link ke produk, label "LOOKBOOK / DROP 01".

- [ ] **Step 6: Implementasi Newsletter**

Form email dengan validasi; setelah submit tampilkan pesan jujur bahwa backend belum ada dan email tidak disimpan. Tidak ada fake success.

- [ ] **Step 7: Verifikasi visual homepage**

Run dev server, cek 390px/768px/1440px, tidak ada overflow, hierarki jelas, semua CTA mengarah ke route nyata.

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: build MONOLIT homepage sections"
```

---

### Task 6: Katalog, Search, Filter, Sort, dan Halaman Kategori

**Files:**
- Create: `src/components/catalog/{CatalogView,FilterPanel,SortSelect,ActiveFilters}.tsx`
- Create: `src/components/product/ProductGrid.tsx`
- Create: `src/app/produk/page.tsx`, `src/app/kategori/[slug]/page.tsx`
- Modify: `src/components/layout/SearchDialog.tsx`

**Interfaces:**
- Consumes: `filterProducts`, `sortProducts`, `searchProducts`, `ProductCard`.
- Produces: `<CatalogView initialCategory?: CategorySlug lockedCategory?: boolean />` yang membaca `useSearchParams` dan menulis state ke URL dengan `router.replace`.

- [ ] **Step 1: Implementasi CatalogView**

Sinkronkan `q`, `kategori`, `min`, `max`, `ukuran`, `warna`, `stok`, `sort` ke query string. Hitung hasil dengan fungsi murni. Tampilkan jumlah hasil, chip filter aktif, reset semua, empty state dengan CTA hapus filter.

- [ ] **Step 2: Implementasi FilterPanel**

Desktop sidebar; mobile bottom sheet dengan tombol "Filter" + badge jumlah filter aktif. Kontrol: checkbox kategori, input harga min/max, checkbox ukuran, swatch warna, toggle "Hanya tersedia". Semua kontrol berlabel.

- [ ] **Step 3: Implementasi SortSelect**

Pilihan: Terbaru, Harga terendah, Harga tertinggi, Nama A–Z. Select asli agar accessible.

- [ ] **Step 4: Implementasi halaman `/produk` dan `/kategori/[slug]`**

`/produk` metadata katalog. `/kategori/[slug]` memvalidasi slug, `generateStaticParams` 5 kategori, metadata per kategori, 404 untuk slug invalid. Katalog terkunci kategori tetapi filter lain tetap aktif.

- [ ] **Step 5: Verifikasi**

Cek search "chaos", filter kategori topi, filter harga 100–200rb, sort harga, URL reload mempertahankan filter, empty state muncul untuk kombinasi mustahil, mobile filter sheet.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: add functional catalog with search, filters, sorting, and categories"
```

---

### Task 7: Detail Produk

**Files:**
- Create: `src/components/product/{ProductGallery,VariantPicker,SizeGuideDialog,ProductAccordion,RelatedProducts}.tsx`
- Create: `src/app/produk/[slug]/page.tsx`
- Modify: `src/app/produk/[slug]/opengraph-image` tidak dibuat; gunakan gambar produk sebagai OG.

**Interfaces:**
- Consumes: `getProductBySlug`, `getProductsByCategory`, `useCart`, `buildProductMessage`, `waUrl`, `site`.
- Produces: halaman statis untuk 15 slug; JSON-LD `Product`; `generateMetadata` per produk.

- [ ] **Step 1: Implementasi halaman dan metadata**

`generateStaticParams` 15 slug, `notFound()` untuk slug invalid, breadcrumb, layout 2 kolom (galeri sticky desktop), metadata title/description/OG.

- [ ] **Step 2: Implementasi galeri**

Gambar 1:1, tombol zoom membuka lightbox, panah kiri/kanan + Esc, thumbnail hanya bila >1 gambar. Alt text spesifik.

- [ ] **Step 3: Implementasi variant, stok, qty, add to cart**

Ukuran wajib dipilih (kecuali hanya satu opsi → auto). Add to cart disabled sampai ukuran dipilih atau stok 0. Qty dibatasi stok. Setelah add, buka cart drawer dan tampilkan konfirmasi.

- [ ] **Step 4: Implementasi size guide, accordion, CTA WhatsApp**

Dialog size guide dengan tabel + cara ukur + perbedaan fit + toleransi. Accordion Material & Perawatan, Pengiriman, Pengembalian. CTA WhatsApp memakai pesan produk; fallback salin bila nomor kosong.

- [ ] **Step 5: Implementasi RelatedProducts**

4 produk dari kategori sama (kecuali produk ini), fallback produk lain, memakai ProductCard.

- [ ] **Step 6: Verifikasi**

Buka OS-01, cek harga coret, pilih ukuran, add to cart, buka size guide via keyboard, cek produk stok 0 (CP-03) tidak bisa ditambah.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add product detail page with gallery, variants, and size guide"
```

---

### Task 8: Halaman Keranjang dan Persistensi

**Files:**
- Create: `src/components/cart/{CartLineItem,CartSummary}.tsx`, `src/app/keranjang/page.tsx`
- Modify: `src/components/layout/CartDrawer.tsx`

**Interfaces:**
- Consumes: `useCart`, `formatRupiah`, `products`.
- Produces: halaman `/keranjang` dengan empty state, daftar line, qty stepper, hapus, subtotal, info ongkir, CTA checkout.

- [ ] **Step 1: Implementasi CartLineItem**

Gambar 1:1 80–96px, nama link ke PDP, SKU/warna/ukuran, harga, qty stepper dengan batas stok, tombol hapus berlabel.

- [ ] **Step 2: Implementasi CartSummary**

Subtotal, ongkir "Dikonfirmasi via WhatsApp", total = subtotal, catatan pembayaran manual, CTA checkout, lanjut belanja.

- [ ] **Step 3: Implementasi halaman keranjang**

Empty state dengan CTA katalog. `aria-live` untuk perubahan qty/subtotal.

- [ ] **Step 4: Verifikasi persistensi**

Tambah 2 produk, refresh, cart tetap; ubah qty melebihi stok → clamp; hapus; kosongkan; cek drawer dan halaman sinkron.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add cart page and persistent cart behavior"
```

---

### Task 9: Checkout dan WhatsApp

**Files:**
- Create: `src/components/checkout/{CheckoutForm,OrderSummary,CopyOrderDialog}.tsx`
- Create: `src/app/checkout/page.tsx`

**Interfaces:**
- Consumes: `validateCheckout`, `buildOrderMessage`, `waUrl`, `site`, `useCart`.
- Produces: alur checkout tanpa payment gateway; pesan WhatsApp sesuai format PRD; fallback salin pesan.

- [ ] **Step 1: Implementasi form dan validasi**

Field: nama, WhatsApp, alamat, kota, kecamatan, kode pos, catatan. Error inline per field, `aria-describedby`, fokus ke field pertama yang error. Tombol submit disabled saat cart kosong.

- [ ] **Step 2: Implementasi ringkasan pesanan**

Line produk + variant + qty + harga, subtotal, ongkir manual, total. Empty state bila cart kosong dengan CTA katalog.

- [ ] **Step 3: Implementasi submit**

Bila `waUrl` menghasilkan URL: buka tab baru dan tampilkan panel "Pesanan diteruskan ke WhatsApp" + tombol kosongkan keranjang. Bila nomor kosong: buka `CopyOrderDialog` berisi pesan lengkap + tombol salin + penjelasan nomor belum diatur. Tidak menghapus cart otomatis.

- [ ] **Step 4: Verifikasi pesan**

Isi form, submit, periksa pesan memuat semua line, data pengiriman, dan total. Uji nomor kosong → dialog salin. Uji validasi field kosong.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: add checkout flow with WhatsApp order and honest fallback"
```

---

### Task 10: Tentang, Kontak, FAQ, Kebijakan, 404

**Files:**
- Create: `src/app/tentang/page.tsx`, `src/app/kontak/page.tsx`, `src/app/faq/page.tsx`
- Create: `src/app/kebijakan/{pengiriman,pengembalian,privasi}/page.tsx`, `src/app/syarat-ketentuan/page.tsx`
- Create: `src/data/{faq,policies}.ts`, `src/components/ui/Accordion.tsx` (modify bila perlu)
- Modify: `src/app/not-found.tsx`

**Interfaces:**
- Consumes: `site`, `categories`, `products`, `Accordion`, `Container`, `SectionHeading`.
- Produces: 7 halaman konten dengan metadata masing-masing.

- [ ] **Step 1: Implementasi Tentang**

Hero editorial, narasi MONOLIT, filosofi, visi, misi, nilai (bentuk tegas, bahan berat, produksi terbatas), grid visual produk, CTA katalog.

- [ ] **Step 2: Implementasi Kontak**

Kartu WhatsApp/email/Instagram/alamat/jam. Nilai kosong → "Belum dikonfigurasi" + penjelasan bahwa pemilik mengisi `src/data/site.ts`. CTA WhatsApp hanya aktif bila nomor ada; bila tidak, tampilkan catatan jujur.

- [ ] **Step 3: Implementasi FAQ**

10 pertanyaan dalam accordion, dikelompokkan: Pesanan, Ukuran & Produk, Pengiriman & Pembayaran, Pengembalian & Perawatan. Jawaban akurat dengan kebijakan.

- [ ] **Step 4: Implementasi 4 halaman kebijakan**

Pengiriman (proses 1–3 hari kerja, kurir dikonfirmasi via WhatsApp, ongkir manual), pengembalian (7 hari, belum dipakai, tag utuh, hubungi WhatsApp), privasi (data hanya untuk pesanan, tidak dijual), syarat & ketentuan. Tanggal berlaku 27 November 2026.

- [ ] **Step 5: Implementasi 404**

Desain konsisten, CTA beranda + katalog.

- [ ] **Step 6: Verifikasi semua link footer/navbar**

Cek setiap route mengembalikan 200, tidak ada link mati.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "feat: add about, contact, FAQ, policy pages, and 404"
```

---

### Task 11: SEO, Accessibility, dan Performance Pass

**Files:**
- Create: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/lib/seo.ts`
- Modify: semua `page.tsx` untuk metadata; `src/app/layout.tsx` untuk skip link dan JSON-LD Organization.

**Interfaces:**
- Produces: `buildMetadata({ title, description, path, image? }): Metadata`, sitemap berisi 13 route + 15 produk + 5 kategori, robots mengizinkan crawl kecuali `/checkout` dan `/keranjang`.

- [ ] **Step 1: Implementasi helper metadata dan terapkan per halaman**

Title unik, description Indonesia, canonical, OG (gambar produk), Twitter card.

- [ ] **Step 2: Implementasi sitemap, robots, JSON-LD**

Sitemap memakai `site.url`. JSON-LD Product di PDP (name, image, sku, offers price IDR, availability) dan Organization di layout.

- [ ] **Step 3: Audit accessibility**

Skip link, heading hierarchy satu H1 per halaman, alt text, label form, focus visible, kontras, dialog focus trap, `aria-live` cart, reduced motion.

- [ ] **Step 4: Audit performance**

Cek `sizes` setiap `next/image`, hanya hero `priority`, font `display: swap`, tidak ada import library berat, gambar 1:1 tidak distorsi.

- [ ] **Step 5: Build dan commit**

Run: `npm.cmd run build`. Expected: sukses, semua route statis/dinamis sesuai rencana.

```bash
git add -A
git commit -m "feat: add SEO metadata, sitemap, robots, and accessibility pass"
```

---

### Task 12: QA Menyeluruh, Visual Review, dan README

**Files:**
- Create: `README.md`, `docs/qa-checklist.md`
- Modify: file yang ditemukan bermasalah saat QA.

**Interfaces:**
- Consumes: seluruh aplikasi.

- [ ] **Step 1: Jalankan test dan build**

Run: `npm.cmd test`, `npm.cmd run build`.
Expected: semua PASS, build sukses.

- [ ] **Step 2: Jalankan dev server dan review browser**

Cek 390px, 768px, 1440px: homepage, katalog, filter mobile, search, PDP, size guide, cart, checkout, tentang, kontak, FAQ, 4 kebijakan, 404. Cek console error, broken image, horizontal overflow.

- [ ] **Step 3: Uji alur end-to-end**

Tambah produk → refresh → cart tetap → checkout → validasi → pesan WhatsApp/salin → kosongkan cart. Uji produk habis dan qty melebihi stok.

- [ ] **Step 4: Perbaiki temuan**

Setiap bug diperbaiki dan diverifikasi ulang; catat di `docs/qa-checklist.md`.

- [ ] **Step 5: Tulis README**

Cara install/jalan/build/test, struktur folder, cara mengubah produk/harga/stok, cara mengisi `site.ts` (WhatsApp/email/IG/alamat/jam), catatan aset gambar konsep, dan daftar route.

- [ ] **Step 6: Build final dan commit**

```bash
git add -A
git commit -m "docs: add README and complete QA pass"
```

---

## Self-Review

- **Spec coverage:** 13 halaman PRD tercakup di Task 5–10; search/filter/sort Task 6; cart Task 8; checkout/WhatsApp Task 9; SEO/a11y/perf Task 11; gambar & SKU Task 2; copy Indonesia di seluruh task; fallback jujur di Task 5/9/10.
- **Type consistency:** `Product`, `CartLine`, `CatalogFilters`, `CheckoutInput` didefinisikan sekali di Task 2–3 dan dipakai ulang dengan nama sama.
- **Review Focus tests:** cart korup (Task 3), qty/stok (Task 3 & 7), WhatsApp kosong (Task 3 & 9), slug/filter invalid (Task 6 & 7), drawer mobile (Task 4 & 12).
- **Proportion:** plan berisi interface dan verifikasi, bukan transkrip implementasi.
