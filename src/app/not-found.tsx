import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-8 bg-ink px-6 py-24 text-center text-bone">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-concrete">Error 404</p>
      <h1 className="font-display text-6xl uppercase leading-none sm:text-8xl">
        Halaman
        <br />
        tidak ada.
      </h1>
      <p className="max-w-md text-sm leading-relaxed text-concrete">
        Alamat yang kamu tuju sudah dipindahkan atau tidak pernah ada. Kembali ke koleksi dan
        temukan yang lain.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="border border-bone bg-bone px-6 py-3 font-mono text-xs uppercase tracking-widest text-ink transition-colors hover:bg-lime"
        >
          Kembali ke beranda
        </Link>
        <Link
          href="/produk"
          className="border border-bone/40 px-6 py-3 font-mono text-xs uppercase tracking-widest text-bone transition-colors hover:border-lime hover:text-lime"
        >
          Lihat katalog
        </Link>
      </div>
    </section>
  );
}
