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
  role: "Intern Fullstack",
  tagline:
    "Terus berusaha dan menyerahkan hasil akhir kepada Yang Maha Kuasa.",
  location: "Indonesia",
  photo: "photo-960.webp", // Hero memakai varian responsif; asli tetap disimpan
  about: [
    "Awalnya saya hanya penasaran kenapa sebuah tombol bisa bereaksi ketika diklik. Rasa penasaran itu berubah menjadi ketertarikan yang lebih besar: dengan beberapa baris logika, kita bisa membuat hal-hal yang sebelumnya hanya ada di kepala.",
    "Saya termasuk orang yang suka mengeksplorasi hal baru, kadang random, selama itu menyenangkan, tidak menyusahkan orang lain, dan tetap bermanfaat di dunia maupun di akhirat. Prinsip sederhana itu yang saya bawa ketika memutuskan mendalami dunia programming.",
    "Selama magang sebagai Intern Fullstack di BeOne Optima Solusi, saya belajar bahwa menulis kode hanyalah satu bagian. Saya juga perlu memahami bagaimana frontend dan backend saling bicara, bagaimana hasil diuji, dan bagaimana orang lain memakai apa yang kita bangun. Tim intern di sini memakai AI sebagai alat bantu untuk mempercepat riset, debugging, dan dokumentasi — selama hasil akhirnya tetap saya pahami dan bisa saya jelaskan.",
  ],
  contacts: {
    email: "fauzan.sammy5@smk.belajar.id",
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
    stack: ["Playwright", "TypeScript", "Vite", "Node.js"],
    process: [
      "Menulis skenario pengujian untuk alur utama yang paling sering dipakai.",
      "Menambahkan pemeriksaan tampilan dasar pada ukuran desktop dan ponsel.",
      "Menyimpan tangkapan layar dan video sebagai artefak yang bisa dibuka kembali.",
      "Merapikan perintah sehingga pengujian bisa dijalankan dari satu tempat.",
    ],
    result:
      "Tujuh skenario otomatis, dua belas tangkapan layar, dan dua rekaman alur tersedia sebagai bahan verifikasi dan dokumentasi.",
  },
  {
    id: "gateway",
    tag: "Integrasi",
    title: "Jembatan Pengiriman Pesan Dua Arah",
    problem:
      "Sistem inbox perlu berbicara dengan layanan pengirim pesan lokal tanpa membocorkan kredensial atau detail teknis yang tidak perlu.",
    role:
      "Menghubungkan alur kirim dan terima, memastikan status pengiriman tercatat, serta menambah pengiriman massal termasuk ke grup.",
    stack: ["REST API", "Node.js", "Antrean", "PostgreSQL"],
    process: [
      "Memisahkan data yang boleh ditampilkan dari data yang harus tetap tersembunyi.",
      "Melacak status setiap pengiriman dari antrean sampai selesai.",
      "Menguji percakapan balik-balik agar pesan masuk dan keluar saling terhubung.",
      "Menambahkan aturan agar satu grup menerima satu pesan, bukan satu per anggota.",
    ],
    result:
      "Komunikasi dua arah terverifikasi, status terkirim/gagal tercatat rapi, dan pengiriman massal tetap aman dipakai.",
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
    week: "Minggu 1",
    title: "Peta jalan pertama",
    story:
      "Hari pertama lebih banyak membaca daripada menulis. Saya belajar struktur proyek, cara kerja branch, dan kenapa perubahan kecil pun perlu dicatat.",
    lesson: "Bertanya lebih awal jauh lebih murah daripada menebak lama.",
  },
  {
    week: "Minggu 2",
    title: "Berkenalan dengan data",
    story:
      "Saya mulai menyentuh endpoint dan basis data. Konsep migrasi dan relasi awalnya terasa abstract, lalu pelan-pelan menjadi masuk akal ketika melihat datanya langsung.",
    lesson: "Model data yang rapi menghemat banyak logika di kemudian hari.",
  },
  {
    week: "Minggu 3",
    title: "Antre dan klaim",
    story:
      "Tantangan pertama yang benar-benar membuat saya berpikir: bagaimana dua pengguna bisa mengambil satu pekerjaan yang sama tanpa bentrok.",
    lesson: "Race condition tidak terlihat di demo, tapi selalu muncul di kondisi nyata.",
  },
  {
    week: "Minggu 4",
    title: "Perpindahan yang tidak merusak",
    story:
      "Saya belajar memindahkan percakapan tanpa menghapus jejaknya. Audit trail ternyata bukan sekadar log, melainkan janji bahwa proses bisa dipertanggungjawabkan.",
    lesson: "Perubahan yang aman lebih penting daripada perubahan yang cepat.",
  },
  {
    week: "Minggu 5",
    title: "Layar yang hidup",
    story:
      "Dashboard dan pembaruan waktu nyata masuk. Melihat data berubah tanpa refresh memberi saya gambaran bagaimana backend dan frontend benar-benar saling bicara.",
    lesson: "Realtime yang baik terasa tenang, bukan ribut.",
  },
  {
    week: "Minggu 6",
    title: "Belajar menguji",
    story:
      "Playwright masuk ke rutinitas. Awalnya saya hanya ingin test lolos; kemudian saya sadar nilai utamanya adalah membuat perubahan berikutnya tidak menakutkan.",
    lesson: "Test bukan beban, melainkan catatan perilaku yang dijaga.",
  },
  {
    week: "Minggu 7",
    title: "Dokumentasi yang bisa dilihat",
    story:
      "Saya menambahkan tangkapan layar dan rekaman singkat. Ternyata menjelaskan hasil lewat gambar sering lebih cepat daripada panjang-panjang menjelaskan.",
    lesson: "Artefak visual membantu orang lain memahami tanpa menjalankan kode.",
  },
  {
    week: "Minggu 8",
    title: "Dua arah",
    story:
      "Integrasi pengiriman pesan membuat saya berhadapan dengan status, kegagalan, dan batas kepercayaan. Saya belajar memisahkan apa yang boleh terlihat dari apa yang harus disimpan rapat.",
    lesson: "Kredensial dan data sensitif tidak pernah boleh menyelinap ke antarmuka.",
  },
  {
    week: "Minggu 9",
    title: "Banyak penerima",
    story:
      "Fitur kirim massal dan media datang bersamaan. Saya belajar memecah antarmuka menjadi tab dan helper bersama supaya aturan tidak ditulis ulang di banyak tempat.",
    lesson: "Struktur yang rapi membuat fitur baru terasa lebih ringan.",
  },
  {
    week: "Minggu 10",
    title: "Grup bukan sekadar angka",
    story:
      "Bagian paling menarik: mendukung pengiriman ke grup. Satu grup harus menerima satu pesan, bukan pecahan per anggota. Saya menguji langsung di lingkungan lokal sebelum hasilnya saya anggap selesai.",
    lesson: "Uji nyata lokal sering menemukan hal yang test unit tidak melihat.",
  },
  {
    week: "Minggu 11",
    title: "Menceritakan kembali",
    story:
      "Saya menyusun portofolio ini: memilih mana yang boleh diceritakan, mana yang harus disamarkan, dan bagaimana perjalanan ini terasa seperti sebuah peta, bukan daftar tugas.",
    lesson: "Refleksi membuat pengalaman jadi lebih mudah dibawa ke langkah berikutnya.",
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
