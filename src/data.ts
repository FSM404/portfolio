// === [1] KONFIGURASI, KONSTANTA & VARIABEL DASAR (EDIT DI SINI SAJA) ===
// Seluruh teks portofolio dikumpulkan di sini supaya mudah diganti tanpa
// menyentuh komponen. Tidak ada data internal, kredensial, atau endpoint
// sensitif yang disimpan di repo ini.

export type Project = {
  id: string;
  tag: string;
  title: string;
  problem: string;
  role: string;
  stack: string[];
  process: string[];
  result: string;
};

export type TimelineStop = {
  week: string;
  title: string;
  story: string;
  lesson: string;
};

export type Skill = {
  name: string;
  level: number; // 1–5, hanya untuk visualisasi
};

export const profile = {
  name: "Fauzan Sammy Mochtar",
  initials: "FSM",
  company: "BeOne Optima Solusi",
  companyUrl: "https://beonesolution.com",
  role: "Intern Fullstack",
  tagline:
    "Terus berusaha dan menyerahkan hasil akhir kepada Yang Maha Kuasa.",
  location: "Indonesia",
  photo: "photo.jpg",
  about: [
    "Awalnya saya hanya penasaran kenapa sebuah tombol bisa bereaksi ketika diklik. Rasa penasaran itu berubah menjadi ketertarikan yang lebih besar: dengan beberapa baris logika, kita bisa membuat hal-hal yang sebelumnya hanya ada di kepala.",
    "Saya termasuk orang yang suka mengeksplorasi hal baru, kadang random, selama itu menyenangkan, tidak menyusahkan orang lain, dan tetap bermanfaat di dunia maupun di akhirat. Prinsip sederhana itu yang saya bawa ketika memutuskan mendalami dunia programming.",
    "Selama magang sebagai Intern Fullstack di BeOne Optima Solusi, saya belajar bahwa menulis kode hanyalah satu bagian. Saya juga perlu memahami bagaimana frontend dan backend saling bicara, bagaimana hasil diuji, dan bagaimana orang lain memakai apa yang kita bangun. Tim intern di sini memakai AI sebagai alat bantu untuk mempercepat riset, debugging, dan dokumentasi — selama hasil akhirnya tetap saya pahami dan bisa saya jelaskan.",
  ],
  contacts: {
    email: "fauzansammymochtar@gmail.com",
    phone: "0881-7545-943",
    github: "https://github.com/FSM404",
    linkedin: "", // Kosong karena belum punya profil LinkedIn
    linkedinLabel: "LinkedIn: belum punya",
    extra: null as string | null,
  },
};

export const projects: Project[] = [
  {
    id: "inbox",
    tag: "Kolaborasi",
    title: "Inbox Kolaboratif Waktu Nyata",
    problem:
      "Percakapan yang masuk perlu ditangani bersama. Tanpa aturan klaim yang jelas, dua orang bisa mengerjakan pesan yang sama dan hasilnya saling menimpa.",
    role:
      "Membangun web dan server lokal, merancang alur pengambilan serta perpindahan percakapan, dan menambahkan pembaruan status langsung di layar.",
    stack: ["React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Socket.IO"],
    process: [
      "Memetakan status sebuah percakapan dari masuk sampai selesai.",
      "Membuat mekanisme klaim yang aman ketika dua pengguna mengambil bersamaan.",
      "Menambahkan catatan perpindahan agar riwayat tetap dapat dilacak.",
      "Menghubungkan perubahan data ke antarmuka tanpa refresh halaman.",
    ],
    result:
      "Pesan tidak lagi diambil dua kali, perpindahan tercatat, dan tim dapat melihat perubahan secara langsung.",
  },
  {
    id: "qc",
    tag: "Quality Control",
    title: "Pengujian Antarmuka Otomatis & Dokumentasi Visual",
    problem:
      "Perubahan kecil pada tampilan sering merusak alur yang sudah berjalan. Pengecekan manual lambat, tidak konsisten, dan sulit diulang oleh orang lain.",
    role:
      "Menyiapkan skenario pengujian otomatis, tangkapan layar multi-perangkat, dan rekaman alur untuk dokumentasi.",
    stack: ["Playwright", "JavaScript", "Vite", "Node.js"],
    process: [
      "Menulis skrip Playwright dengan JavaScript untuk alur utama yang paling sering dipakai.",
      "Menambahkan pemeriksaan tampilan dasar pada ukuran desktop dan ponsel.",
      "Menyimpan tangkapan layar dan video sebagai artefak yang bisa dibuka kembali.",
      "Merapikan perintah sehingga pengujian bisa dijalankan dari satu tempat.",
    ],
    result:
      "Tujuh skenario otomatis, dua belas tangkapan layar, dan dua rekaman alur tersedia sebagai bahan verifikasi dan dokumentasi.",
  },
  {
    id: "loadtest",
    tag: "Performance",
    title: "Load Testing dengan JMeter",
    problem:
      "Fitur yang terasa normal saat dipakai satu orang bisa melambat ketika dipakai banyak orang sekaligus. Tanpa beban buatan, batas performa aplikasi sulit diketahui.",
    role:
      "Melakukan load testing pada aplikasi internal yang sudah ada dan sedang dikembangkan, dengan mempelajari dan memakai JMeter: menyiapkan skrip, menjalankannya, lalu membaca hasilnya.",
    stack: ["JMeter", "Groovy", "HTTP", "JSON"],
    process: [
      "Mempelajari dasar HTTP method serta request dan response berformat JSON.",
      "Membuat variabel dan memakai Groovy untuk menyimpan cookie agar sesi tetap terbawa antar-request.",
      "Menyusun skenario beban lalu menjalankan load test pada aplikasi.",
      "Membaca hasil untuk menemukan titik yang melambat di bawah beban.",
    ],
    result:
      "Aplikasi teruji di bawah beban buatan, dan titik yang butuh perhatian bisa diidentifikasi dari data hasil test.",
  },
  {
    id: "gateway",
    tag: "Integrasi",
    title: "Gateway & Inbox Pesan Dua Arah",
    problem:
      "Sistem inbox dan gateway perlu berbicara dengan layanan pengirim pesan lokal tanpa membocorkan kredensial atau detail teknis yang tidak perlu.",
    role:
      "Menghubungkan alur kirim dan terima antara gateway dan inbox, memastikan status pengiriman tercatat, serta menambah pengiriman massal termasuk ke grup.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "Redis", "BullMQ", "Socket.IO"],
    process: [
      "Memisahkan data yang boleh ditampilkan dari data yang harus tetap tersembunyi.",
      "Melacak status setiap pengiriman dari antrean sampai selesai.",
      "Menguji percakapan balik-balik agar pesan masuk dan keluar saling terhubung.",
      "Menambahkan aturan agar satu grup menerima satu pesan, bukan satu per anggota.",
    ],
    result:
      "Komunikasi dua arah antara gateway dan inbox terverifikasi, status terkirim/gagal tercatat rapi, dan pengiriman massal tetap aman dipakai.",
  },
  {
    id: "laporan",
    tag: "Pelaporan",
    title: "Laporan Penggunaan yang Konsisten",
    problem:
      "Log aktivitas dan ringkasan harian mudah tertukar. Di sisi antarmuka, filter mitra juga tertimpa kartu berikutnya ketika dibuka.",
    role:
      "Merapikan sumber data laporan dan memperbaiki perilaku dropdown pada tampilan pengguna.",
    stack: ["React", "SQL", "Prisma"],
    process: [
      "Membedakan log kejadian dari akumulasi harian.",
      "Memastikan pemilik data diambil dari sumber yang tepat.",
      "Menguji dropdown pada beberapa ukuran layar.",
      "Menambahkan pengujian agar perbaikan tidak hilang saat kode berubah.",
    ],
    result:
      "Ringkasan harian menjadi lebih dapat dipercaya dan filter tetap terbaca di desktop maupun ponsel.",
  },
];

export const timeline: TimelineStop[] = [
  {
    week: "Juni",
    title: "Persiapan environment dan tugas QC pertama",
    story:
      "Bulan pertama dimulai dengan orientasi kantor dan pengenalan tim, lalu menyiapkan environment pengembangan dengan bantuan Devin: rencana awal memakai Podman, lalu berganti ke Docker CLI di WSL2. Setelah environment siap, saya mendapat tugas QC pertama menggunakan Playwright.",
    lesson: "Fondasi environment yang rapi memudahkan semua pekerjaan berikutnya.",
  },
  {
    week: "Juli",
    title: "Banyak testing: manual, Playwright, dan JMeter",
    story:
      "Bulan kedua dipenuhi tugas testing, baik manual maupun otomatis dengan Playwright, lalu berlanjut ke JMeter untuk load test aplikasi internal. Dari sini saya mulai terbiasa berpindah alat dan melihat sisi berbeda dari pengujian yang sama.",
    lesson: "Berganti-ganti alat justru memperkuat pemahaman dasar.",
  },
  {
    week: "Agustus",
    title: "WhatsApp gateway bersama tim tiga orang",
    story:
      "Bulan ini saya mulai mengerjakan project yang masih berjalan sampai sekarang, yaitu WhatsApp gateway, dalam tim tiga orang: saya di backend, satu orang di frontend web, dan satu orang di frontend mobile. Di awal bulan saya juga sempat mengikuti TOEIC setelah terpilih, dan di masa ini saya banyak belajar dasar HTTP: method seperti GET dan POST, body JSON pada request dan response, serta pembuatan variabel untuk menyimpan cookie dan sebagainya.",
    lesson: "Pembagian peran yang jelas membuat pekerjaan tim lebih cepat bergerak.",
  },
  {
    week: "September",
    title: "Update, bug fixing, dan mulai dipakai internal",
    story:
      "September dipenuhi pembaruan project: penambahan fitur, bug fixing, dan perbaikan lain. Project ini juga sudah dipakai secara internal.",
    lesson: "Perbaikan kecil yang terus-menerus membuat produk layak dipakai.",
  },
  {
    week: "Oktober",
    title: "Backend dipecah dua, lalu jadi fullstack",
    story:
      "Backend dipecah menjadi dua agar tidak monolith: gateway dan inbox menjadi dua project terpisah. Pemisahan itu dikerjakan oleh teman saya saat saya pergi untuk gladi bersih TKA; setelah kembali saya merapikannya dengan menghapus dead code, membuang data database yang tidak berguna, lalu melakukan hardening di kedua backend. Setelah TKA yang riil, saya menjadi fullstack gateway, dan frontend web yang tadinya menggarap dua web kini menjadi fullstack inbox.",
    lesson: "Memahami alasan di balik perubahan arsitektur lebih penting daripada hanya memindahkan kode.",
  },
  {
    week: "November",
    title: "Menyelaraskan gateway dan inbox",
    story:
      "Sebagai fullstack, tugas saya menyelaraskan backend gateway dan frontend gateway agar saling terhubung, sekaligus memperbaiki contract API dan tampilan web.",
    lesson: "Kesepakatan kontrak API menyelamatkan banyak waktu debugging.",
  },
  {
    week: "Desember",
    title: "Bulan terakhir",
    story:
      "Bulan terakhir dipakai untuk merapikan sisa pekerjaan, menyiapkan serah terima, serta menyelesaikan portofolio dan catatan akhir menjelang penutupan PKL pada 22 Desember.",
    lesson: "Menutup pekerjaan dengan rapi sama pentingnya dengan memulainya.",
  },
  {
    week: "22 Des 2026",
    title: "Penutupan PKL (rencana)",
    story:
      "Titik akhir yang direncanakan: serah terima, refleksi, dan portofolio yang sudah live lebih dulu. Saya sengaja menandainya sebagai rencana, bukan cerita yang sudah terjadi.",
    lesson: "Rencana yang jujur lebih baik daripada cerita yang dipaksakan.",
  },
];

export const skillsBefore: Skill[] = [
  { name: "Logika pemrograman dasar", level: 4 },
  { name: "HTML & CSS dasar", level: 3 },
  { name: "Debugging manual", level: 3 },
  { name: "Git dasar", level: 2 },
  { name: "Kolaborasi teknis", level: 2 },
];

export const skillsAfter: Skill[] = [
  { name: "Integrasi FE–BE lewat REST", level: 4 },
  { name: "React + TypeScript + Vite", level: 4 },
  { name: "NestJS, Prisma & SQL", level: 3 },
  { name: "Playwright & Quality Control", level: 4 },
  { name: "JMeter untuk uji beban", level: 3 },
  { name: "Realtime dengan Socket.IO", level: 3 },
  { name: "Aksesibilitas & responsivitas", level: 4 },
  { name: "AI-assisted development", level: 4 },
];
