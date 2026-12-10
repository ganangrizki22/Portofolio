// =========================================
// DATA HALAMAN PRICELIST (/pricelist)
// Semua teks & harga di halaman Pricelist diatur dari file ini, jadi
// cukup ubah di sini tanpa menyentuh komponen.
//
// PENTING: harga & isi paket di bawah masih CONTOH (template awal).
// Ganti dengan harga dan ruang lingkup asli sebelum dipublikasikan.
//   price: angka rupiah.
// =========================================

export const PRICELIST_HERO = {
  eyebrow: "Jasa Pembuatan Website",
  title: "Website yang rapi, cepat, dan siap tumbuh bersama bisnis Anda",
  text: "Dari landing page sampai toko online dan dashboard admin. Dikerjakan langsung oleh developer berpengalaman 6+ tahun dengan React, Vue.js, dan Node.js.",
  highlights: [
    { icon: "bi-award", text: "Pengalaman 6+ tahun" },
    { icon: "bi-phone", text: "Responsif di semua perangkat" },
    { icon: "bi-headset", text: "Dukungan setelah rilis" },
  ],
};

export const CATEGORIES = [
  {
    key: "company",
    label: "Company Profile",
    icon: "bi-building",
    description:
      "Perkenalkan bisnis, layanan, dan portfolio Anda lewat website yang profesional dan mudah ditemukan calon pelanggan.",
    plans: [
      {
        name: "Company Profile Basic",
        price: 1500000,
        features: [
          "Hingga 5 halaman (Beranda, Tentang, Layanan, Galeri, Kontak)",
          "Desain responsif ponsel, tablet, dan desktop",
          "Formulir kontak dan tombol WhatsApp",
          "Peta lokasi dan tautan media sosial",
          "SEO dasar (judul, deskripsi, sitemap)",
          "2x revisi desain",
          "Hosting sudah termasuk",
          "Bantuan pasang domain .com / .id (biaya domain terpisah)",
        ],
      },
    ],
  },
  {
    key: "store",
    label: "Toko Online",
    icon: "bi-bag-heart",
    description:
      "Tampilkan produk dan terima pesanan lewat toko online milik Anda sendiri, lengkap dengan dashboard untuk mengelolanya.",
    plans: [
      {
        name: "Toko Online Basic",
        price: 1500000,
        features: [
          "Katalog hingga 30 produk dengan kategori",
          "Pencarian produk",
          "Keranjang belanja",
          "Checkout lewat WhatsApp",
          "Panel admin untuk kelola produk",
          "2x revisi desain",
          "Hosting sudah termasuk",
          "Bantuan pasang domain .com / .id (biaya domain terpisah)",
        ],
      },
    ],
  },
  {
    key: "webapp",
    label: "Web App & Dashboard",
    icon: "bi-window-sidebar",
    description:
      "Dashboard admin dan sistem berbasis web untuk membantu operasional bisnis Anda berjalan lebih rapi.",
    plans: [
      {
        name: "Web App Basic",
        price: 1500000,
        features: [
          "Login admin",
          "1 modul data (tambah, ubah, hapus)",
          "Tabel dengan pencarian, filter, dan urutan",
          "Ringkasan angka sederhana",
          "Responsif sampai layar ponsel",
          "2x revisi desain",
          "Hosting sudah termasuk",
          "Bantuan pasang domain .com / .id (biaya domain terpisah)",
        ],
      },
    ],
  },
];

export const INCLUDED = [
  { icon: "bi-phone", title: "Responsif", text: "Tampil rapi di ponsel, tablet, dan desktop." },
  { icon: "bi-speedometer2", title: "Performa cepat", text: "Gambar dioptimalkan dan dimuat secara lazy." },
  { icon: "bi-search", title: "SEO dasar", text: "Struktur dan meta tag siap dikenali mesin pencari." },
  { icon: "bi-shield-lock", title: "Aman", text: "HTTPS dan praktik keamanan dasar sejak awal." },
  { icon: "bi-brush", title: "Desain modern", text: "Tampilan bersih dengan tema terang dan gelap." },
  { icon: "bi-life-preserver", title: "Dukungan rilis", text: "Dibantu setelah website online." },
];

export const STEPS = [
  { icon: "bi-chat-dots", title: "Konsultasi", text: "Ceritakan bisnis dan tujuan website Anda. Kita tentukan paket dan fitur yang paling pas." },
  { icon: "bi-pencil-square", title: "Desain & penawaran", text: "Saya siapkan rancangan tampilan dan rincian biaya sebelum pengerjaan dimulai." },
  { icon: "bi-code-slash", title: "Pengembangan", text: "Website dibangun bertahap. Anda bisa memantau dan memberi masukan di tengah jalan." },
  { icon: "bi-rocket-takeoff", title: "Rilis & dukungan", text: "Website online, lalu saya dampingi dengan penyesuaian setelah rilis." },
];

export const FAQ = [
  { q: "Berapa lama pengerjaan website?", a: "Tergantung ruang lingkupnya. Landing page biasanya selesai dalam hitungan hari hingga sekitar dua minggu, sedangkan toko online dan aplikasi web membutuhkan waktu lebih lama. Estimasi pastinya saya berikan setelah konsultasi." },
  { q: "Apakah sudah termasuk domain dan hosting?", a: "Hosting sudah termasuk di paket dasar. Domain (.com atau .id) tidak termasuk dan dibayar sesuai pilihan Anda (umumnya sekitar Rp150–300 ribu per tahun), tetapi saya bantu memilih dan memasangnya sampai website online." },
  { q: "Bagaimana jika saya ingin revisi?", a: "Revisi tampilan dibahas sejak awal dan tercantum di penawaran, sehingga jelas batasannya untuk kedua belah pihak." },
  { q: "Bagaimana sistem pembayarannya?", a: "Umumnya dibayar bertahap: uang muka di awal dan pelunasan saat website selesai. Skemanya bisa didiskusikan sesuai kebutuhan." },
  { q: "Apakah website bisa dikembangkan nanti?", a: "Bisa. Website dibangun dengan struktur yang rapi sehingga fitur baru dapat ditambahkan seiring bisnis Anda berkembang." },
];
