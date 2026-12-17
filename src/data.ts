// === [1] KONFIGURASI, KONSTANTA & VARIABEL DASAR (EDIT DI SINI SAJA) ===
// Seluruh teks portofolio dikumpulkan di sini supaya mudah diganti tanpa
// menyentuh komponen. Tidak ada data internal, kredensial, atau endpoint
// sensitif yang disimpan di repo ini.

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectShot = {
  src: string;
  label: string;
};

export type Project = {
  id: string;
  tag: string;
  title: string;
  problem: string;
  role: string;
  stack: string[];
  process: string[];
  result: string;
  metrics: ProjectMetric[];
  gallery?: ProjectShot[];
  /** Tampilkan slider wireframe generik di detail case study. */
  showWireframe?: boolean;
  /** Catatan jujur bila dokumentasi visual terbatas. */
  note?: string;
};

export type TimelineStop = {
  month: string;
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
    id: "testing",
    tag: "Quality Control",
    title: "Pengujian Otomatis & Load Testing",
    problem:
      "Perubahan kecil pada tampilan sering merusak alur yang sudah berjalan, dan fitur yang terasa normal saat dipakai satu orang bisa melambat ketika dipakai banyak orang sekaligus.",
    role:
      "Menyiapkan skenario pengujian otomatis dengan Playwright, lalu mempelajari dan memakai JMeter untuk load test pada aplikasi internal yang sudah berjalan.",
    stack: ["Playwright", "JavaScript", "JMeter", "Groovy", "HTTP", "JSON"],
    process: [
      "Menulis skrip Playwright dengan JavaScript untuk alur utama yang paling sering dipakai.",
      "Menambahkan pemeriksaan tampilan dasar pada ukuran desktop, lalu menyimpan tangkapan layar dan rekaman alur sebagai artefak.",
      "Membuat variabel dan memakai Groovy untuk menyimpan cookie agar sesi tetap terbawa antar-request.",
      "Menyusun skenario beban, menjalankan load test, dan membaca hasilnya untuk menemukan titik yang melambat.",
    ],
    result:
      "Alur utama teruji otomatis pada tampilan desktop, dan aplikasi teruji di bawah beban buatan sehingga titik yang butuh perhatian bisa diidentifikasi dari data.",
    metrics: [
      { value: "Desktop", label: "viewport teruji otomatis" },
      { value: "JMeter", label: "skenario beban dijalankan" },
    ],
    note: "Dokumentasi visual periode QC terbatas. Case study ini merangkum metode, alat, dan temuan yang masih dapat dipertanggungjawabkan tanpa menampilkan artefak yang tidak tersedia.",
  },
  {
    id: "gateway",
    tag: "Integrasi",
    title: "Gateway & Inbox Pesan Dua Arah",
    problem:
      "Sistem inbox dan gateway perlu berbicara dua arah dengan layanan pengirim pesan lokal: pesan, reaksi, edit, dan status harus sampai tanpa membocorkan kredensial, sementara kegagalan webhook mudah tidak terlihat.",
    role:
      "Menghubungkan alur kirim dan terima antara gateway dan inbox di kedua engine WhatsApp, menyelaraskan kontrak reaksi/edit, menjaga kredensial webhook, serta menulis dokumentasi serah terima.",
    stack: [
      "NestJS",
      "Prisma",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "whatsapp-web.js",
      "Baileys",
      "Jest",
    ],
    process: [
      "Memisahkan data yang boleh ditampilkan dari data yang harus tetap tersembunyi.",
      "Melacak status setiap pengiriman dari antrean sampai selesai dan menandai pesan yang diedit.",
      "Meneruskan reaksi dan edit masuk sebagai event native, bukan teks emoji yang di-flatten.",
      "Mendiagnosis webhook 401: API key target inbox, sinkronisasi secret, dan health per target.",
      "Menguji percakapan balik-balik serta aturan satu grup menerima satu pesan, bukan satu per anggota.",
    ],
    result:
      "Event reaksi/edit dari customer diproses di kedua engine, target webhook inbox punya guard dan health check, dan kegagalan 401 yang sebelumnya diam kini bisa ditelusuri. Seluruh test backend lulus.",
    metrics: [
      { value: "2 engine", label: "WWEBJS + Baileys" },
      { value: "401 → 201", label: "webhook delivery dipulihkan" },
    ],
    showWireframe: false,
    gallery: [
      { src: "gateway/dashboard.png", label: "Dashboard operator" },
      { src: "gateway/numbers.png", label: "Manajemen nomor WhatsApp" },
      { src: "gateway/send-message.png", label: "Kirim pesan" },
      { src: "gateway/message-log-usage.png", label: "Message log & usage" },
      { src: "gateway/webhooks.png", label: "Target webhook" },
      { src: "gateway/api-docs.png", label: "API docs" },
      { src: "gateway/settings.png", label: "Pengaturan akun" },
    ],
  },
];

export const timeline: TimelineStop[] = [
  {
    month: "Juni",
    title: "Persiapan environment dan tugas QC pertama",
    story:
      "Bulan pertama dimulai dengan orientasi kantor dan pengenalan tim, lalu menyiapkan environment pengembangan dengan bantuan Devin: rencana awal memakai Podman, lalu berganti ke Docker CLI di WSL2. Setelah environment siap, saya mendapat tugas QC pertama menggunakan Playwright.",
    lesson: "Fondasi environment yang rapi memudahkan semua pekerjaan berikutnya.",
  },
  {
    month: "Juli",
    title: "Banyak testing: manual, Playwright, dan JMeter",
    story:
      "Bulan kedua dipenuhi tugas testing, baik manual maupun otomatis dengan Playwright, lalu berlanjut ke JMeter untuk load test aplikasi internal. Dari sini saya mulai terbiasa berpindah alat dan melihat sisi berbeda dari pengujian yang sama.",
    lesson: "Berganti-ganti alat justru memperkuat pemahaman dasar.",
  },
  {
    month: "Agustus",
    title: "WhatsApp gateway bersama tim tiga orang",
    story:
      "Bulan ini saya mulai mengerjakan project yang masih berjalan sampai sekarang, yaitu WhatsApp gateway, dalam tim tiga orang: saya di backend, satu orang di frontend web, dan satu orang di frontend mobile. Di awal bulan saya juga sempat mengikuti TOEIC setelah terpilih, dan di masa ini saya banyak belajar dasar HTTP: method seperti GET dan POST, body JSON pada request dan response, serta pembuatan variabel untuk menyimpan cookie dan sebagainya.",
    lesson: "Pembagian peran yang jelas membuat pekerjaan tim lebih cepat bergerak.",
  },
  {
    month: "September",
    title: "Update, bug fixing, dan mulai dipakai internal",
    story:
      "September dipenuhi pembaruan project: penambahan fitur, bug fixing, dan perbaikan lain. Project ini juga sudah dipakai secara internal.",
    lesson: "Perbaikan kecil yang terus-menerus membuat produk layak dipakai.",
  },
  {
    month: "Oktober",
    title: "Backend dipecah dua, lalu bertukar peran",
    story:
      "Backend dipecah menjadi dua agar tidak monolith: gateway dan inbox menjadi dua project terpisah. Pemisahan itu dikerjakan oleh teman saya saat saya pergi untuk gladi bersih TKA; setelah kembali saya merapikannya dengan menghapus dead code, membuang data database yang tidak berguna, lalu melakukan hardening di kedua backend. Setelah TKA yang riil, saya bertukar peran dengan frontend web: saya menyerahkan backend inbox dan mengambil frontend gateway.",
    lesson: "Memahami alasan di balik perubahan arsitektur lebih penting daripada hanya memindahkan kode.",
  },
  {
    month: "November",
    title: "Menyelaraskan gateway dan inbox",
    story:
      "Sebagai pemegang frontend gateway, tugas saya menyelaraskan backend gateway dan frontend gateway agar saling terhubung, sekaligus memperbaiki contract API dan tampilan web.",
    lesson: "Kesepakatan kontrak API menyelamatkan banyak waktu debugging.",
  },
  {
    month: "Desember",
    title: "Bulan terakhir",
    story:
      "Bulan terakhir dipakai untuk merapikan sisa pekerjaan gateway: menyelaraskan kontrak reaksi/edit, memperbaiki kredensial webhook yang sempat menghasilkan 401, menambah health check target, lalu menyiapkan dokumentasi serah terima untuk PIC inbox dan mobile. Portofolio dan catatan akhir ikut diselesaikan menjelang penutupan PKL pada 22 Desember.",
    lesson: "Menutup pekerjaan dengan rapi sama pentingnya dengan memulainya.",
  },
  {
    month: "22 Des 2026",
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
  { name: "Webhook reliability & observability", level: 3 },
  { name: "Dokumentasi teknis & handover", level: 4 },
  { name: "Aksesibilitas & responsivitas", level: 4 },
  { name: "AI-assisted development", level: 4 },
];
