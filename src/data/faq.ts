export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqGroup = {
  title: string;
  items: FaqItem[];
};

export const faqGroups: FaqGroup[] = [
  {
    title: "Pesanan",
    items: [
      {
        question: "Bagaimana cara memesan di MONOLIT?",
        answer:
          "Pilih produk, tentukan warna dan ukuran, lalu tambahkan ke keranjang. Buka halaman checkout, isi data pengiriman, dan kirim ringkasan pesanan melalui WhatsApp. Pesanan diproses setelah ketersediaan dan ongkir dikonfirmasi.",
      },
      {
        question: "Apakah saya perlu membuat akun?",
        answer:
          "Tidak. MONOLIT tidak mewajibkan akun. Data yang kamu isi di checkout hanya dipakai untuk memproses pesanan melalui WhatsApp.",
      },
      {
        question: "Apakah keranjang saya tersimpan?",
        answer:
          "Ya. Keranjang disimpan di perangkatmu sendiri dan tetap ada setelah halaman dimuat ulang. Keranjang tidak tersinkron antar perangkat.",
      },
    ],
  },
  {
    title: "Ukuran & Produk",
    items: [
      {
        question: "Bagaimana cara memilih ukuran yang tepat?",
        answer:
          "Buka panduan ukuran di halaman produk. Ukur lebar dada, panjang badan, dan bahu pada pakaian yang sudah kamu miliki, lalu bandingkan dengan tabel. Toleransi produksi ±1–2 cm.",
      },
      {
        question: "Apa beda oversized dan boxy fit?",
        answer:
          "Oversized memberi ruang lebih di badan dan lengan dengan panjang yang tetap. Boxy fit lebih pendek dan lurus di badan sehingga siluetnya lebih kotak. Keduanya memakai bahan heavyweight agar bentuknya tidak jatuh.",
      },
      {
        question: "Apakah warna produk sama dengan foto?",
        answer:
          "Foto dibuat dengan pencahayaan studio yang konsisten. Warna bisa sedikit berbeda tergantung layar dan cahaya di ruanganmu. Jika ragu, tanyakan warna asli melalui WhatsApp sebelum memesan.",
      },
      {
        question: "Bagaimana cara merawat produk?",
        answer:
          "Cuci dengan air dingin, balikkan pakaian sebelum dicuci, jangan gunakan pemutih, dan setrika pada suhu rendah. Untuk topi, bersihkan dengan kain lembap dan jangan direndam.",
      },
    ],
  },
  {
    title: "Pengiriman & Pembayaran",
    items: [
      {
        question: "Berapa lama pesanan diproses?",
        answer:
          "Pesanan disiapkan dalam 1–3 hari kerja setelah pembayaran dikonfirmasi. Waktu pengiriman tergantung kurir dan tujuan.",
      },
      {
        question: "Bagaimana ongkir dihitung?",
        answer:
          "Ongkir dihitung berdasarkan kota tujuan dan berat paket. Nominal dan pilihan kurir dikonfirmasi melalui WhatsApp sebelum kamu melakukan pembayaran.",
      },
      {
        question: "Metode pembayaran apa yang tersedia?",
        answer:
          "Pembayaran dilakukan melalui transfer bank atau e-wallet dan dikonfirmasi manual melalui WhatsApp. Website ini belum terhubung ke payment gateway otomatis.",
      },
    ],
  },
  {
    title: "Pengembalian",
    items: [
      {
        question: "Bisakah saya menukar atau mengembalikan produk?",
        answer:
          "Bisa dalam 7 hari setelah paket diterima, selama produk belum dipakai, belum dicuci, dan tag serta kemasan masih utuh. Hubungi WhatsApp dengan nomor pesanan dan foto produk.",
      },
      {
        question: "Apa yang harus dilakukan jika paket rusak atau salah kirim?",
        answer:
          "Simpan kemasan dan ambil foto produk serta label pengiriman, lalu hubungi WhatsApp MONOLIT. Kami akan memeriksa dan menawarkan penggantian atau pengembalian sesuai kondisi.",
      },
    ],
  },
];
