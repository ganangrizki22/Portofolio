// =========================================
// DATA HALAMAN PRICELIST (/pricelist)
// Semua teks & harga di halaman Pricelist diatur dari file ini, jadi
// cukup ubah di sini tanpa menyentuh komponen.
//
// PENTING: harga & isi paket di bawah masih CONTOH (template awal).
// Ganti dengan harga dan ruang lingkup asli sebelum dipublikasikan.
//   price: angka rupiah, atau null untuk "Penawaran sesuai kebutuhan".
//   popular: true untuk menyorot satu paket per kategori.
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
    title: "Paket Website Company Profile",
    description:
      "Perkenalkan bisnis, layanan, dan portfolio Anda lewat website yang profesional dan mudah ditemukan calon pelanggan.",
    plans: [
      {
        name: "Landing Page",
        price: 1500000,
        priceNote: "sekali bayar",
        description: "Satu halaman fokus untuk memperkenalkan bisnis dan mengarahkan pengunjung menghubungi Anda.",
        features: [
          "1 halaman panjang (hero, layanan, kontak)",
          "Desain responsif desktop & mobile",
          "Tombol WhatsApp dan peta lokasi",
          "Pengaturan SEO dasar",
          "Integrasi media sosial",
        ],
      },
      {
        name: "Company Profile",
        price: 3000000,
        priceNote: "sekali bayar",
        popular: true,
        description: "Website multi-halaman lengkap: tentang, layanan, portfolio, dan formulir kontak.",
        features: [
          "Hingga 8 halaman",
          "Galeri portfolio / proyek",
          "Formulir kontak",
          "SEO dasar dan Google Search Console",
          "Animasi halus dan performa cepat",
          "Integrasi media sosial dan WhatsApp",
        ],
      },
      {
        name: "Business",
        price: null,
        description: "Untuk perusahaan dengan struktur halaman lebih kompleks atau fitur khusus.",
        features: [
          "Jumlah halaman sesuai kebutuhan",
          "Katalog produk dengan filter dan pencarian",
          "Panel admin untuk kelola konten",
          "Integrasi API / sistem yang sudah ada",
          "Desain khusus sesuai identitas brand",
        ],
      },
    ],
  },
  {
    key: "store",
    label: "Toko Online",
    icon: "bi-bag-heart",
    title: "Paket Website Toko Online",
    description:
      "Tampilkan produk dan terima pesanan lewat toko online milik Anda sendiri, lengkap dengan dashboard untuk mengelolanya.",
    plans: [
      {
        name: "Katalog + WhatsApp",
        price: 4500000,
        priceNote: "sekali bayar",
        description: "Katalog produk yang rapi, pembeli memesan lewat WhatsApp.",
        features: [
          "Katalog produk dengan kategori dan pencarian",
          "Keranjang belanja",
          "Checkout via WhatsApp",
          "Dashboard kelola produk dan stok",
          "Desain responsif",
        ],
      },
      {
        name: "Toko Online Lengkap",
        price: 8500000,
        priceNote: "sekali bayar",
        popular: true,
        description: "Toko online penuh dengan pembayaran otomatis dan ongkos kirim real-time.",
        features: [
          "Akun pelanggan dengan verifikasi email",
          "Wishlist dan keranjang tersimpan per akun",
          "Pembayaran otomatis (Virtual Account & QRIS)",
          "Ongkos kirim real-time",
          "Dashboard admin: produk, pesanan, nomor resi",
          "Notifikasi pesanan real-time",
        ],
      },
      {
        name: "Toko Custom",
        price: null,
        description: "Untuk kebutuhan khusus seperti multi-gudang, marketplace, atau integrasi sistem lain.",
        features: [
          "Alur pesanan sesuai proses bisnis Anda",
          "Integrasi payment gateway dan kurir pilihan",
          "Laporan penjualan",
          "Hak akses beberapa admin",
        ],
      },
    ],
  },
  {
    key: "webapp",
    label: "Web App & Dashboard",
    icon: "bi-window-sidebar",
    title: "Paket Aplikasi Web & Dashboard",
    description:
      "Dashboard admin dan sistem berbasis web untuk membantu operasional bisnis Anda berjalan lebih rapi.",
    plans: [
      {
        name: "Dashboard Admin",
        price: 6000000,
        priceNote: "mulai dari",
        description: "Dashboard untuk melihat dan mengelola data bisnis Anda.",
        features: [
          "Login dan hak akses admin",
          "Tabel data dengan pencarian, filter, dan sortir",
          "Integrasi REST API",
          "Tema terang dan gelap",
          "Responsif sampai layar ponsel",
        ],
      },
      {
        name: "Sistem Pemesanan",
        price: 9500000,
        priceNote: "mulai dari",
        popular: true,
        description: "Pelanggan memesan lewat QR atau website, kasir memproses lewat dashboard.",
        features: [
          "Pesan lewat QR meja tanpa akun",
          "Pembayaran QRIS / Virtual Account",
          "Dashboard kasir dengan bunyi notifikasi",
          "Alur status pesanan sampai selesai",
          "Ringkasan pendapatan harian",
        ],
      },
      {
        name: "Aplikasi Custom",
        price: null,
        description: "Aplikasi web sesuai alur kerja unik bisnis Anda, dari nol.",
        features: [
          "Analisis kebutuhan dan rancangan alur",
          "Backend, database, dan API khusus",
          "Integrasi layanan pihak ketiga",
          "Dokumentasi dan serah terima",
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
  { q: "Apakah sudah termasuk domain dan hosting?", a: "Domain dan hosting bisa dibantu pengadaan dan setup-nya. Rincian apakah termasuk di dalam paket atau biaya terpisah akan dijelaskan jelas di penawaran." },
  { q: "Bagaimana jika saya ingin revisi?", a: "Revisi tampilan dibahas sejak awal dan tercantum di penawaran, sehingga jelas batasannya untuk kedua belah pihak." },
  { q: "Bagaimana sistem pembayarannya?", a: "Umumnya dibayar bertahap: uang muka di awal dan pelunasan saat website selesai. Skemanya bisa didiskusikan sesuai kebutuhan." },
  { q: "Apakah website bisa dikembangkan nanti?", a: "Bisa. Website dibangun dengan struktur yang rapi sehingga fitur baru dapat ditambahkan seiring bisnis Anda berkembang." },
];
