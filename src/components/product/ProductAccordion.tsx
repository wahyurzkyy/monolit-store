import { Accordion } from "@/components/ui/Accordion";
import type { Product } from "@/types/product";

export function ProductAccordion({ product }: { product: Product }) {
  return (
    <Accordion
      items={[
        {
          title: "Material & Komposisi",
          content: (
            <div className="space-y-3">
              <p>{product.material}</p>
              <p>
                Semua bahan dipilih untuk menjaga bentuk setelah dipakai dan dicuci. Jika kamu
                memiliki sensitivitas terhadap bahan tertentu, tanyakan detail sebelum memesan.
              </p>
            </div>
          ),
        },
        {
          title: "Perawatan",
          content: (
            <div className="space-y-3">
              <p>{product.care}</p>
              <p>
                Keringkan di tempat teduh dan simpan terlipat, bukan digantung, agar siluet tidak
                melar.
              </p>
            </div>
          ),
        },
        {
          title: "Pengiriman",
          content: (
            <div className="space-y-3">
              <p>
                Pesanan diproses dalam 1–3 hari kerja setelah pembayaran dikonfirmasi. Ongkir
                dihitung berdasarkan tujuan dan berat, lalu dikonfirmasi melalui WhatsApp.
              </p>
              <p>
                Nomor resi dikirim setelah paket diserahkan ke kurir. Waktu pengiriman mengikuti
                layanan kurir yang dipilih.
              </p>
            </div>
          ),
        },
        {
          title: "Pengembalian",
          content: (
            <div className="space-y-3">
              <p>
                Pengembalian atau penukaran dapat diajukan dalam 7 hari setelah paket diterima,
                selama produk belum dipakai, belum dicuci, dan tag serta kemasan masih utuh.
              </p>
              <p>
                Ajukan melalui WhatsApp pada halaman kontak dengan menyertakan nomor pesanan dan
                foto produk.
              </p>
            </div>
          ),
        },
      ]}
    />
  );
}
