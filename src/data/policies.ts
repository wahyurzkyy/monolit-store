export type PolicySection = {
  heading: string;
  paragraphs: string[];
};

export type Policy = {
  slug: string;
  title: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
};

const updated = "27 November 2026";

export const policies: Record<string, Policy> = {
  pengiriman: {
    slug: "pengiriman",
    title: "Kebijakan Pengiriman",
    updated,
    intro:
      "Pesanan MONOLIT dikirim dari Indonesia setelah ketersediaan produk, ongkir, dan pembayaran dikonfirmasi melalui WhatsApp.",
    sections: [
      {
        heading: "Waktu proses",
        paragraphs: [
          "Pesanan disiapkan dalam 1–3 hari kerja setelah pembayaran dikonfirmasi. Pesanan yang masuk pada hari libur diproses pada hari kerja berikutnya.",
          "Jika ada produk yang ternyata tidak tersedia, kami menghubungimu melalui WhatsApp untuk menawarkan penggantian, penundaan, atau pengembalian dana.",
        ],
      },
      {
        heading: "Kurir dan ongkir",
        paragraphs: [
          "Kurir dipilih berdasarkan tujuan dan ketersediaan layanan. Ongkir dihitung dari kota tujuan dan berat paket, lalu dikonfirmasi melalui WhatsApp sebelum pembayaran.",
          "Nomor resi dikirim melalui WhatsApp setelah paket diserahkan ke kurir.",
        ],
      },
      {
        heading: "Area pengiriman",
        paragraphs: [
          "Pengiriman tersedia ke seluruh Indonesia melalui kurir rekanan. Untuk tujuan di luar jangkauan kurir reguler, kami akan menginformasikan alternatif pengiriman.",
        ],
      },
      {
        heading: "Risiko pengiriman",
        paragraphs: [
          "Setelah paket diserahkan ke kurir, waktu pengiriman mengikuti layanan kurir. Simpan nomor resi dan pantau pengiriman. Jika paket terlambat atau bermasalah, hubungi kami agar dapat dibantu penelusurannya.",
        ],
      },
    ],
  },
  pengembalian: {
    slug: "pengembalian",
    title: "Kebijakan Pengembalian",
    updated,
    intro:
      "Kami ingin produk yang kamu terima sesuai. Pengembalian atau penukaran dapat diajukan dalam 7 hari setelah paket diterima.",
    sections: [
      {
        heading: "Syarat pengembalian",
        paragraphs: [
          "Produk belum dipakai, belum dicuci, tidak terkena parfum atau noda, dan tag serta kemasan masih utuh.",
          "Sertakan nomor pesanan, alasan pengembalian, dan foto produk. Untuk produk rusak atau salah kirim, sertakan foto kemasan dan label pengiriman.",
        ],
      },
      {
        heading: "Proses",
        paragraphs: [
          "Ajukan pengembalian melalui WhatsApp pada halaman kontak. Setelah disetujui, kirim produk kembali ke alamat yang diberikan. Biaya pengiriman pengembalian ditanggung pembeli, kecuali kesalahan berasal dari kami.",
          "Pemeriksaan dilakukan setelah produk diterima. Penggantian atau pengembalian dana diproses dalam 3–7 hari kerja.",
        ],
      },
      {
        heading: "Yang tidak dapat dikembalikan",
        paragraphs: [
          "Produk yang sudah dipakai, dicuci, diubah ukurannya, atau kehilangan tag tidak dapat dikembalikan. Produk dengan tanda sale final mengikuti keterangan yang tertera saat pembelian.",
        ],
      },
    ],
  },
  privasi: {
    slug: "privasi",
    title: "Kebijakan Privasi",
    updated,
    intro:
      "MONOLIT hanya mengumpulkan data yang diperlukan untuk memproses pesanan dan menjawab pertanyaanmu.",
    sections: [
      {
        heading: "Data yang dikumpulkan",
        paragraphs: [
          "Nama, nomor WhatsApp, alamat pengiriman, kota, kecamatan, kode pos, dan catatan pesanan yang kamu isi di halaman checkout.",
          "Website ini tidak memakai akun pengguna, tidak menjalankan iklan bertarget, dan tidak memasang alat analitik pihak ketiga.",
        ],
      },
      {
        heading: "Penggunaan data",
        paragraphs: [
          "Data dipakai untuk memeriksa pesanan, menghitung ongkir, mengirim paket, dan menghubungimu terkait pesanan. Data tidak dijual atau dibagikan untuk tujuan pemasaran.",
          "Data dapat dibagikan kepada jasa pengiriman sebatas nama, alamat, dan nomor telepon yang diperlukan untuk pengiriman.",
        ],
      },
      {
        heading: "Penyimpanan dan hakmu",
        paragraphs: [
          "Data pesanan disimpan selama diperlukan untuk administrasi dan kewajiban hukum. Kamu dapat meminta akses, koreksi, atau penghapusan data dengan menghubungi kontak resmi MONOLIT.",
        ],
      },
      {
        heading: "Cookie dan penyimpanan lokal",
        paragraphs: [
          "Keranjang belanja disimpan di localStorage perangkatmu agar tidak hilang saat halaman dimuat ulang. Data ini tidak dikirim ke server selama proses belanja.",
        ],
      },
    ],
  },
  "syarat-ketentuan": {
    slug: "syarat-ketentuan",
    title: "Syarat dan Ketentuan",
    updated,
    intro:
      "Dengan menggunakan website MONOLIT dan mengirim pesanan, kamu menyetujui ketentuan berikut.",
    sections: [
      {
        heading: "Produk dan harga",
        paragraphs: [
          "Harga ditampilkan dalam Rupiah dan dapat berubah tanpa pemberitahuan. Harga coret, jika ada, adalah harga peluncuran yang tercatat pada data produk, bukan hitungan waktu.",
          "Gambar produk adalah aset konsep studio. Warna dan detail dapat berbeda sedikit dari produk fisik. Kami berusaha menampilkan produk seakurat mungkin.",
        ],
      },
      {
        heading: "Pesanan",
        paragraphs: [
          "Pesanan melalui website diteruskan ke WhatsApp dan baru dianggap sah setelah ketersediaan, ongkir, dan pembayaran dikonfirmasi oleh MONOLIT.",
          "Kami dapat membatalkan pesanan jika stok tidak tersedia, data pengiriman tidak lengkap, atau pembayaran tidak dikonfirmasi dalam waktu yang disepakati.",
        ],
      },
      {
        heading: "Pembayaran",
        paragraphs: [
          "Pembayaran dilakukan melalui transfer bank atau e-wallet dan dikonfirmasi manual. Website tidak memproses pembayaran otomatis dan tidak menyimpan data kartu.",
        ],
      },
      {
        heading: "Batasan tanggung jawab",
        paragraphs: [
          "MONOLIT bertanggung jawab atas produk sesuai ketentuan pengembalian. Kami tidak bertanggung jawab atas keterlambatan yang disebabkan oleh kurir, cuaca, atau keadaan di luar kendali kami.",
        ],
      },
      {
        heading: "Hukum yang berlaku",
        paragraphs: [
          "Ketentuan ini tunduk pada hukum yang berlaku di Indonesia. Pertanyaan dapat disampaikan melalui kontak resmi MONOLIT.",
        ],
      },
    ],
  },
};

export const policyLinks = [
  { href: "/kebijakan/pengiriman", label: "Kebijakan Pengiriman" },
  { href: "/kebijakan/pengembalian", label: "Kebijakan Pengembalian" },
  { href: "/kebijakan/privasi", label: "Kebijakan Privasi" },
  { href: "/syarat-ketentuan", label: "Syarat & Ketentuan" },
];
