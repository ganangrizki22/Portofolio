// =========================================
// DATA HALAMAN PRICELIST (/pricelist)
// Semua teks & harga di halaman Pricelist diatur dari file ini, jadi
// cukup ubah di sini tanpa menyentuh komponen.
//
// Model bisnis: jasa PEMBUATAN saja, sekali bayar, lalu serah terima (handover)
// ke akun milik klien. Tidak ada biaya bulanan ke saya dan tidak ada pengelolaan server. Biaya pihak ketiga (domain, hosting) dibayar klien ke penyedianya.
//   price: angka rupiah.
// =========================================

export const PRICELIST_HERO = {
  eyebrow: "Jasa Pembuatan Website",
  title: "Website yang rapi, cepat, dan siap tumbuh bersama bisnis Anda",
  text: "Dari landing page sampai toko online dan dashboard admin. Dikerjakan langsung oleh developer berpengalaman 6+ tahun dengan Vue.js, React.js, dan Node.js.",
  highlights: [
    { icon: "bi-award", text: "Pengalaman 6+ tahun" },
    { icon: "bi-phone", text: "Responsif di semua perangkat" },
    { icon: "bi-headset", text: "Garansi bug 14 hari" },
  ],
};

export const CATEGORIES = [
  {
    key: "company",
    label: "Company Profile",
    cta: "Konsultasi Company Profile",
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
          "Setup & online di akun hosting milik Anda",
          "Serah terima kode, akun, dan panduan penggunaan",
          "Garansi perbaikan bug 14 hari setelah serah terima",
        ],
      },
    ],
  },
  {
    key: "store",
    label: "Toko Online",
    cta: "Konsultasi Toko Online",
    icon: "bi-bag-heart",
    description:
      "Tampilkan produk dan terima pesanan lewat toko online milik Anda sendiri, lengkap dengan dashboard untuk mengelolanya.",
    plans: [
      {
        name: "Toko Online Basic",
        tab: "Basic",
        price: 2000000,
        features: [
          "Katalog hingga 30 produk dengan kategori",
          "Pencarian produk",
          "Keranjang belanja",
          "Checkout lewat WhatsApp",
          "Panel admin untuk kelola produk",
          "2x revisi desain",
          "Setup & online di akun hosting milik Anda",
          "Serah terima kode, akun, dan panduan penggunaan",
          "Garansi perbaikan bug 14 hari setelah serah terima",
        ],
      },
      {
        name: "Toko Online Lengkap",
        tab: "Lengkap",
        price: 4000000,
        features: [
          "Katalog hingga 100 produk dengan kategori",
          "Pencarian produk dan keranjang belanja",
          "Akun pembeli (daftar, masuk, riwayat pesanan)",
          "Ongkos kirim otomatis lewat RajaOngkir",
          "Pembayaran online lewat Midtrans (QRIS, transfer, e-wallet)",
          "Email konfirmasi pesanan otomatis",
          "Panel admin untuk kelola produk dan pesanan",
          "Integrasi memakai akun RajaOngkir dan Midtrans milik Anda",
          "2x revisi desain",
          "Setup & online di akun hosting milik Anda",
          "Serah terima kode, akun, dan panduan penggunaan",
          "Garansi perbaikan bug 14 hari setelah serah terima",
        ],
      },
    ],
  },
  {
    key: "webapp",
    label: "Web App & Dashboard",
    cta: "Konsultasi Web App",
    icon: "bi-window-sidebar",
    description:
      "Dashboard admin dan sistem berbasis web untuk membantu operasional bisnis Anda berjalan lebih rapi.",
    plans: [
      {
        name: "Web App Basic",
        price: 2500000,
        features: [
          "Login admin",
          "1 modul data (tambah, ubah, hapus)",
          "Tabel dengan pencarian, filter, dan urutan",
          "Ringkasan angka sederhana",
          "Responsif sampai layar ponsel",
          "2x revisi desain",
          "Setup & online di akun hosting milik Anda",
          "Serah terima kode, akun, dan panduan penggunaan",
          "Garansi perbaikan bug 14 hari setelah serah terima",
        ],
      },
    ],
  },
  {
    key: "invitation",
    label: "Undangan Digital",
    cta: "Konsultasi Undangan Digital",
    icon: "bi-envelope-heart",
    description:
      "Undangan pernikahan atau khitanan yang cukup dibagikan lewat satu link, tanpa aplikasi. Harga bisa menyesuaikan kebutuhan dan hasil negosiasi.",
    plans: [
      {
        name: "Undangan Digital Plus",
        tab: "Template Plus",
        price: 150000,
        priceLabel: "mulai dari",
        features: [
          "Beberapa tema siap pakai",
          "Hitung mundur",
          "Galeri foto",
          "Link personal untuk kirim undangan",
          "Domain undangan (atau bisa menggunakan domain Anda sendiri, bisa dibantu instalasi pada domain Anda)",
        ],
      },
      {
        name: "Undangan Digital Custom",
        tab: "Desain Custom",
        price: 400000,
        priceLabel: "mulai dari",
        features: [
          "Desain dirancang khusus sesuai tema pengantin (warna, motif, dan suasana)",
          "Semua fitur paket Template Plus",
          "Animasi pembuka disesuaikan dengan konsep Anda",
          "Revisi desain 2x",
          "Link undangan gratis; domain sendiri opsional (dibeli atas nama Anda, saya bantu memasangnya)",
          "Garansi perbaikan bug 14 hari",
        ],
      },
    ],
  },
];

// Biaya pihak ketiga: dibayar klien langsung ke penyedia (bukan ke saya).
// Angka sengaja berupa perkiraan; harga resmi bisa berubah, jadi cek di penyedianya.
export const THIRD_PARTY = {
  eyebrow: "Perlu Anda ketahui",
  title: "Biaya di luar paket, tanpa kejutan",
  text: "Biaya pembuatan website dibayar ke saya sekali. Beberapa layanan pendukung dibayar langsung ke penyedianya atas nama Anda, tanpa selisih harga atau keuntungan untuk saya. Perkiraannya saya tulis di penawaran sebelum Anda memutuskan.",
  toMe: {
    label: "Dibayar ke saya",
    price: "Sekali bayar",
    text: "Biaya pembuatan sesuai paket yang Anda pilih.",
    points: ["Desain dan pengembangan website", "Setup online di akun milik Anda", "Serah terima dan panduan penggunaan", "Garansi bug 14 hari"],
  },
  toProvider: {
    label: "Dibayar ke penyedia",
    price: "Sesuai layanan",
    text: "Layanan pendukung yang dipakai website Anda.",
    points: ["Domain (tahunan)", "Hosting, database, dan gambar sesuai kebutuhan", "Ongkir, pembayaran online, dan email (paket Lengkap)", "Atas nama Anda, tanpa tambahan biaya dari saya"],
  },
  note: "Angka di atas hanya perkiraan. Tarif resmi ditentukan penyedia dan bisa berubah.",
  items: [
    {
      icon: "bi-globe2",
      title: "Domain",
      purpose: "Alamat website Anda, misalnya namabisnis.com.",
      price: "Rp150–300 rb",
      unit: "/ tahun",
      detail: "Dibayar sekali tiap tahun, bisa diperpanjang kapan saja.",
      tag: "Selalu ada",
      needs: ["Company Profile", "Toko Online", "Web App"],
    },
    {
      icon: "bi-hdd-network",
      title: "Hosting",
      purpose: "Tempat website 'tinggal' agar bisa dibuka siapa saja.",
      price: "Gratis",
      unit: "untuk website kecil",
      detail: "Jika pengunjung ramai, paket berbayar umumnya mulai puluhan ribu rupiah per bulan.",
      tag: "Selalu ada",
      needs: ["Company Profile", "Toko Online", "Web App"],
    },
    {
      icon: "bi-database",
      title: "Database",
      purpose: "Menyimpan data produk, akun, dan transaksi.",
      price: "Gratis",
      unit: "untuk data kecil",
      detail: "Berbayar jika datanya besar atau Anda butuh layanan yang lebih stabil.",
      tag: "Sesuai fitur",
      needs: ["Toko Online", "Web App"],
    },
    {
      icon: "bi-images",
      title: "Penyimpanan gambar",
      purpose: "Menyimpan dan mempercepat tampilan foto produk.",
      price: "Gratis",
      unit: "untuk kebutuhan awal",
      detail: "Berbayar jika jumlah foto dan pengunjung sangat banyak.",
      tag: "Sesuai fitur",
      needs: ["Toko Online"],
    },
    {
      icon: "bi-truck",
      title: "Ongkos kirim",
      purpose: "Menghitung ongkir otomatis saat pembeli checkout (RajaOngkir).",
      price: "Sesuai paket API",
      unit: "dari penyedia",
      detail: "Tersedia paket awal yang terbatas. Berbayar jika permintaan cek ongkir banyak. Cek tarif terbaru di penyedia.",
      tag: "Paket Lengkap",
      needs: ["Toko Online Lengkap"],
    },
    {
      icon: "bi-envelope-paper",
      title: "Email pesanan",
      purpose: "Mengirim email otomatis, misalnya konfirmasi pesanan.",
      price: "Gratis",
      unit: "untuk volume kecil",
      detail: "Berbayar jika email yang dikirim sangat banyak.",
      tag: "Sesuai fitur",
      needs: ["Toko Online Lengkap", "Web App"],
    },
    {
      icon: "bi-credit-card-2-front",
      title: "Pembayaran online",
      purpose: "Terima pembayaran otomatis (QRIS, transfer, e-wallet).",
      price: "Per transaksi",
      unit: "sesuai tarif penyedia",
      detail: "Pemasangannya termasuk di paket Toko Online Lengkap. Biaya per transaksi dipotong langsung oleh penyedia.",
      tag: "Paket Lengkap",
      needs: ["Toko Online Lengkap"],
    },
  ],
};

export const INCLUDED = [
  { icon: "bi-phone", title: "Responsif", text: "Tampil rapi di ponsel, tablet, dan desktop." },
  { icon: "bi-speedometer2", title: "Performa cepat", text: "Gambar dioptimalkan dan dimuat secara lazy." },
  { icon: "bi-search", title: "SEO dasar", text: "Struktur dan meta tag siap dikenali mesin pencari." },
  { icon: "bi-shield-lock", title: "Aman", text: "HTTPS dan praktik keamanan dasar sejak awal." },
  { icon: "bi-brush", title: "Desain modern", text: "Tampilan bersih dengan tema terang dan gelap." },
  { icon: "bi-life-preserver", title: "Garansi bug", text: "Bug dari pengerjaan saya diperbaiki gratis 14 hari setelah serah terima." },
];

export const TERMS = [
  {
    icon: "bi-cash-coin",
    title: "Pembayaran",
    items: [
      "Uang muka 50% dibayar di awal sebagai tanda pengerjaan dimulai.",
      "Pelunasan 50% dibayar saat website selesai dan sebelum serah terima.",
      "Pembayaran lewat transfer bank atau e-wallet. Bukti pembayaran dikirim via WhatsApp.",
      "Harga final tertulis di penawaran dan tidak berubah selama ruang lingkup tidak berubah.",
    ],
  },
  {
    icon: "bi-pencil-square",
    title: "Pengerjaan & revisi",
    items: [
      "Ruang lingkup dan fitur disepakati tertulis (chat atau penawaran) sebelum pengerjaan.",
      "Revisi desain sebanyak 2x, sesuai ruang lingkup yang disepakati.",
      "Materi (logo, teks, foto, data produk) disediakan klien. Keterlambatan materi dapat menggeser jadwal.",
      "Permintaan di luar kesepakatan awal dihitung sebagai pekerjaan tambahan dengan biaya terpisah.",
    ],
  },
  {
    icon: "bi-box-seam",
    title: "Serah terima",
    items: [
      "Serah terima dilakukan setelah pelunasan.",
      "Yang diserahkan: kode sumber, akses akun hosting dan domain, dan panduan penggunaan.",
      "Domain, hosting, dan database dibuat atas nama klien, sehingga kendali penuh ada di tangan klien.",
      "Biaya domain tahunan dan layanan pihak ketiga (misalnya hosting berbayar atau payment gateway) dibayar klien langsung ke penyedianya.",
    ],
  },
  {
    icon: "bi-shield-check",
    title: "Garansi & dukungan",
    items: [
      "Bug dari hasil pengerjaan diperbaiki gratis selama 14 hari setelah serah terima.",
      "Garansi tidak mencakup kerusakan akibat perubahan kode oleh pihak lain, kesalahan pengisian data, atau gangguan layanan pihak ketiga.",
      "Perubahan, fitur baru, atau bantuan teknis setelah masa garansi dikerjakan terpisah dengan penawaran sendiri.",
      "Saya tidak mengelola server atau menyediakan layanan perawatan bulanan.",
    ],
  },
  {
    icon: "bi-x-octagon",
    title: "Pembatalan",
    items: [
      "Uang muka tidak dapat dikembalikan bila pembatalan dilakukan setelah pengerjaan dimulai, karena sudah dipakai untuk waktu kerja.",
      "Bila proyek berhenti karena tidak ada respons dari klien lebih dari 30 hari, pekerjaan dianggap selesai sebatas yang sudah dikerjakan dan sisa pembayaran disesuaikan dengan progres.",
      "Pekerjaan yang sudah dibayar lunas dan diserahterimakan menjadi milik klien.",
    ],
  },
];

export const FAQ = [
  { q: "Berapa lama pengerjaan website?", a: "Tergantung ruang lingkupnya. Company profile biasanya selesai dalam hitungan hari hingga sekitar dua minggu, sedangkan toko online dan web app membutuhkan waktu lebih lama. Estimasi pastinya saya berikan di penawaran setelah konsultasi." },
  { q: "Apakah sudah termasuk domain dan hosting?", a: "Biaya paket hanya untuk pembuatan website. Domain dan hosting dibeli atas nama Anda sendiri dan dibayar langsung ke penyedianya, jadi Anda memegang kendali penuh. Untuk website kecil bisa memakai hosting gratis (misalnya Netlify atau Cloudflare Pages), sedangkan domain .com / .id umumnya sekitar Rp150–300 ribu per tahun. Saya bantu memilih dan memasangnya sampai website online." },
  {
    q: "Apakah ada biaya bulanan?",
    a: "Tidak ada biaya bulanan ke saya: biaya pembuatan website dibayar sekali. Namun sebuah website memang butuh layanan pihak ketiga yang dibayar langsung ke penyedianya, bukan lewat saya:",
    list: [
      "Domain: sekitar Rp150–300 ribu per tahun.",
      "Hosting: untuk website kecil tersedia hosting gratis (misalnya Netlify atau Cloudflare Pages). Jika pengunjung ramai atau fiturnya besar, Anda bisa perlu paket berbayar, umumnya mulai puluhan ribu rupiah per bulan (cek harga terbaru di penyedianya).",
    ],
    note: "Perkiraan biaya ini saya jelaskan di penawaran sebelum Anda memutuskan.",
  },
  { q: "Saya tidak paham teknis, apakah tetap bisa memakainya?", a: "Bisa. Saat serah terima, saya jelaskan cara memakainya (misalnya mengubah konten atau mengelola produk) dan memberikan panduan tertulis. Anda tidak perlu mengerti kode atau server." },
  { q: "Setelah website jadi, siapa yang mengelola?", a: "Setelah serah terima, website sepenuhnya milik Anda. Saya berikan kode, akses akun, dan panduan penggunaan. Saya tidak mengelola server atau menyediakan perawatan bulanan." },
  { q: "Bagaimana jika ada bug setelah website online?", a: "Bug dari hasil pengerjaan saya diperbaiki gratis selama 14 hari setelah serah terima. Setelah masa garansi, perbaikan atau bantuan teknis dikerjakan terpisah dengan penawaran sendiri." },
  { q: "Bagaimana jika saya ingin revisi?", a: "Paket sudah termasuk 2x revisi desain. Batasnya tercantum di penawaran. Permintaan di luar kesepakatan awal dihitung sebagai pekerjaan tambahan." },
  { q: "Bagaimana sistem pembayarannya?", a: "Dibayar 50% di awal sebagai uang muka dan 50% sisanya saat website selesai. Serah terima kode dan akun dilakukan setelah pelunasan. Pembayaran lewat transfer bank atau e-wallet." },
  { q: "Apakah website bisa dikembangkan nanti?", a: "Bisa. Website dibangun dengan struktur yang rapi, sehingga fitur baru dapat ditambahkan seiring bisnis Anda berkembang. Pengembangan lanjutan dikerjakan sebagai proyek terpisah dengan penawaran sendiri." },
];
