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
    week: "Minggu 1 · 22–26 Jun",
    title: "Orientasi, bukan langsung coding",
    story:
      "Hari pertama saya dan teman saya diajak HRGA berkeliling kantor, berkenalan dengan orang-orang, lalu diperkenalkan dengan sejarah dan struktur perusahaan. Di hari yang sama kami dipertemukan dengan leader kami, Irfan Nadhir Seta, dan diperkenalkan dengan Devin—AI coding agent yang tokennya disediakan perusahaan untuk pekerjaan kami. Awalnya kami diberi akses lewat RDP, tetapi karena ada kendala akhirnya kami kembali bekerja secara lokal. Tugas pertama kami adalah menyiapkan environment dengan bantuan Devin: rencana awal memakai Podman, lalu berganti ke Docker CLI di WSL2.",
    lesson:
      "Mengenal orang dan konteks lebih dulu membuat langkah teknis berikutnya lebih terarah.",
  },
  {
    week: "Minggu 2 · 29 Jun–3 Jul",
    title: "Dari data dummy ke Playwright",
    story:
      "Hari pertama minggu kedua saya mendapat tugas menginput data dummy di project Bisnisku. Setelah itu, sampai Jumat saya diminta mempelajari Playwright dan memakainya untuk menguji project yang sama. Prosesnya cukup menyenangkan, dan saya menulis script pengujian secara manual—membuka alur satu per satu, mencari selector, lalu memastikan hasilnya sesuai.",
    lesson:
      "Menulis test secara manual membuat saya benar-benar memahami alurnya, bukan sekadar menjalankannya.",
  },
  {
    week: "Minggu 3 · 6–10 Jul",
    title: "Lebih cepat, tapi lebih flaky",
    story:
      "Minggu ketiga masih soal automation testing. Saya melanjutkan pengujian project Bisnisku dan mulai menyusun laporan hasilnya dalam format Excel. Saat skrip buatan sendiri dijalankan, prosesnya terasa lambat, jadi saya memakai bantuan AI Google untuk mempercepatnya. Hasilnya memang lebih cepat, tetapi skrip jadi lebih flaky daripada versi manual—akhirnya saya harus merevisi ulang supaya stabil.",
    lesson:
      "Kecepatan yang mengorbankan kestabilan hanya memindahkan pekerjaan; test yang flaky lebih merepotkan daripada test yang lambat.",
  },
  {
    week: "Minggu 4 · 13–17 Jul",
    title: "Pertukaran tugas dan bug invoice Bisnisku",
    story:
      "Di minggu ini sempat ada pertukaran tugas yang kurang jelas antara saya dan teman saya oleh mentor. Setelah pembagiannya dipastikan kembali, saya akhirnya diberi tugas memperbaiki bug di project Bisnisku, di mana tampilan edit invoice berbeda dengan hasil preview invoice-nya. Pada hari Jumat saya hanya masuk setengah hari karena harus daftar ulang di sekolah.",
    lesson:
      "Kejelasan pembagian tugas sejak awal sama pentingnya dengan pengerjaan teknis, terutama saat harus langsung mengejar bug.",
  },
  {
    week: "Minggu 5 · 20–24 Jul",
    title: "Menuntaskan bug invoice",
    story:
      "Di minggu kelima saya masih berusaha memperbaiki fitur tersebut selama satu minggu penuh, dan itu cukup sulit karena saya masih baru serta asing dengan library yang dipakai. Materi dari sekolah dan tempat magang ini pun terasa sangat jauh berbeda. Saya juga memakai Devin, AI yang tertanam di IDE, dan karena masih asing dengan alat itu, penggunaannya jadi tantangan tersendiri. Alih-alih mencatat dan semacamnya, saya lebih memilih brainstorming bersama Devin untuk memahami masalahnya.",
    lesson: "Berdiskusi aktif dengan alat bantu lebih membantu saya memahami masalah daripada sekadar mencatat.",
  },
  {
    week: "Minggu 6 · 27–31 Jul",
    title: "Ganti tugas: load test dengan JMeter",
    story:
      "Di minggu keenam saya masih mengerjakan hal yang sama seperti minggu sebelumnya, kali ini saya selingi dengan manual testing. Pada akhirnya tugas saya diganti meskipun belum selesai; tugas baru saya adalah mempelajari dan memakai JMeter untuk load test Bisnisku lagi. Di sela itu saya tetap belajar struktur kode dan Git secara perlahan. Pada hari Jumat semua WFH karena kantor mau pindah.",
    lesson: "Rasa penasaran yang punya arah berubah jadi energi belajar.",
  },
  {
    week: "Minggu 7 · 3–7 Agu",
    title: "TOEIC dan dasar-dasar HTTP",
    story:
      "Di minggu ketujuh, hari Senin saya masuk sebentar lalu izin untuk mengikuti TOEIC karena saya terpilih. Hari berikutnya saya melanjutkan pembuatan skrip dan sebagainya. Pada masa inilah saya banyak belajar mengenai HTTP method seperti GET, POST, dan lain sebagainya, juga body JSON pada request dan response, serta pembuatan variabel untuk menyimpan cookie dan sebagainya.",
    lesson: "Kesiapan sebelum kesempatan datang sering menentukan cepat lambatnya kita bergerak.",
  },
  {
    week: "Minggu 8 · 10–14 Agu",
    title: "Dari laporan ke repo",
    story:
      "Akhirnya saya masuk ke project fullstack. Commit pertama di repo hanya README, lalu disusul antarmuka, perbaikan error strict TypeScript, CI, dan penyelarasan dengan kontrak backend.",
    lesson: "Repo yang masih kosong bukan masalah; yang penting arah dan kontraknya jelas.",
  },
  {
    week: "Minggu 9 · 17–21 Agu",
    title: "Frontend dan backend mulai bicara",
    story:
      "Fokus minggu ini adalah sinkronisasi dua sisi: aturan, monitoring, status, dan penghapusan data yang tidak lagi dipakai. Saya juga belajar bahwa apa yang terlihat di layar belum tentu sumber aslinya.",
    lesson: "Kontrak yang sinkron menghemat debat panjang antar tim.",
  },
  {
    week: "Minggu 10 · 24–28 Agu",
    title: "Audit dan perapian",
    story:
      "Ada perapian besar: tema visual baru, audit menyeluruh, dan penghapusan berkas mati. Saya belajar bahwa menghapus kode yang tidak terpakai juga bagian dari perbaikan.",
    lesson: "Kode mati yang dibiarkan lama-lama jadi beban.",
  },
  {
    week: "Minggu 11 · 31 Agu–4 Sep",
    title: "Ritme September mulai padat",
    story:
      "September datang dengan ritme yang jauh lebih cepat. Navigasi, ikon, dan alur utama terus disempurnakan supaya perubahan kecil tidak merusak konsistensi.",
    lesson: "Konsistensi kecil membuat fitur besar terasa lebih ringan.",
  },
  {
    week: "Minggu 12 · 7–11 Sep",
    title: "Dokumentasi API jadi kebutuhan",
    story:
      "Halaman dokumentasi API dan panel status mulai dibangun. Saya menyadari dokumentasi bukan lampiran di akhir, melainkan bagian dari produk yang dipakai orang lain.",
    lesson: "Kalau orang lain bisa mencoba sendiri, dokumentasi baru benar-benar berguna.",
  },
  {
    week: "Minggu 13 · 14–18 Sep",
    title: "Kirim massal mulai nyata",
    story:
      "Alur kirim massal dan media batch mulai tersambung. Ada antrian, estimasi jeda, dan status yang jujur—tidak sekadar indikator berjalan tanpa akhir.",
    lesson: "Status yang jelas lebih penting daripada janji kecepatan.",
  },
  {
    week: "Minggu 14 · 21–25 Sep",
    title: "Kontrol room dan grup",
    story:
      "Penerima grup mulai dikenali sebagai tujuan yang berbeda dari nomor perorangan. Saya juga belajar bahwa satu grup harus menerima satu pesan, bukan pecahan per anggota.",
    lesson: "Grup bukan sekadar 'banyak penerima'; aturannya berbeda.",
  },
  {
    week: "Minggu 15 · 28 Sep–2 Okt",
    title: "Dari gateway ke konsol",
    story:
      "Repo berubah peran menjadi sebuah konsol operasional. Navigasi penuh dipulihkan dan pesan error diterjemahkan supaya lebih mudah dipahami pengguna.",
    lesson: "Perubahan nama produk ikut mengubah cara kita memosisikan fitur.",
  },
  {
    week: "Minggu 16 · 5–9 Okt",
    title: "Keamanan dan peran",
    story:
      "Ada Audit pass: tidak ada rahasia yang boleh muncul di notifikasi, hak akses diperjelas, dan kunci tidak boleh tersebar sembarangan. Saya makin disiplin soal batas data.",
    lesson: "Keamanan lebih mudah dijaga sejak awal daripada ditambahkan belakangan.",
  },
  {
    week: "Minggu 17 · 12–16 Okt",
    title: "Operator, tenant, dan batas tanggung jawab",
    story:
      "Saya membantu memisahkan tampilan operator dan tenant. Diskusi FE–BE tentang batas tanggung jawab ternyata sama pentingnya dengan menulis komponen.",
    lesson: "Batas yang ditulis lebih awal mencegah asumsi yang menyesatkan.",
  },
  {
    week: "Minggu 18 · 19–23 Okt",
    title: "Pengujian dan kontrak yang stabil",
    story:
      "Pengujian akhir-ke-akhir dan pengecekan dokumentasi jadi rutinitas. Beberapa test gagal bukan karena fiturnya salah, tapi karena lingkungannya berubah.",
    lesson: "Test yang stabil adalah investasi, bukan sekadar tambahan kerja.",
  },
  {
    week: "Minggu 19 · 26–30 Okt",
    title: "Build produksi dan kenyataannya",
    story:
      "Panel gateway diperkaya, tetapi yang paling mengesankan adalah saat build produksi bisa diuji lokal. Dev dan produksi ternyata punya realita yang berbeda.",
    lesson: "Selalu uji hasil build, jangan only percaya pada dev server.",
  },
  {
    week: "Minggu 20 · 2–6 Nov",
    title: "Request kirim yang sabar",
    story:
      "Batas waktu request kirim disesuaikan dengan batas di backend. Saya belajar bahwa timeout yang jujur jauh lebih baik daripada pengguna menunggu tanpa kejelasan.",
    lesson: "Menunggu dengan jelas masih terasa profesional.",
  },
  {
    week: "Minggu 21 · 9–13 Nov",
    title: "Peran, pemulihan, dan refactor 3-zona",
    story:
      "Alur pemulihan akun dan pembagian peran diperbaiki, lalu struktur besar direfactor supaya aturan tidak ditulis ulang di banyak tempat. Diagram alur juga ikut diperbarui.",
    lesson: "Refactor yang rapi membuat fitur berikutnya lebih murah.",
  },
  {
    week: "Minggu 22 · 16–20 Nov",
    title: "Engine per nomor",
    story:
      "Setiap nomor bisa memilih engine WhatsApp yang berbeda. Ditambah dukungan pesan suara dan penyesuaian kontrak grup, minggu ini banyak soal perilaku yang tidak seragam.",
    lesson: "Dua engine berarti dua perilaku; kontrak yang jelas menyelamatkan.",
  },
  {
    week: "Minggu 23 · 23–27 Nov",
    title: "Inbox dari ujung ke ujung",
    story:
      "Aplikasi inbox dibangun ulang: penerima webhook bertanda tangan, dedupe, identitas nomor, pengiriman balasan lewat gateway, klien Android, pengujian E2E, screenshot, dan rekaman alur.",
    lesson: "Integrasi baru terasa nyata saat pesan benar-benar balik-balik.",
  },
  {
    week: "Minggu 24 · 30 Nov–4 Des",
    title: "Merapikan dokumentasi menjelang akhir",
    story:
      "Fase akhir: merapikan dokumentasi dan memastikan portofolio ini tetap akurat. Tidak ada fitur besar di pekan ini—justru pekerjaan kecil seperti merapikan catatan yang paling banyak menyita waktu.",
    lesson: "Menceritakan ulang adalah bagian dari menyelesaikan.",
  },
  {
    week: "Minggu 25 · 7–11 Des",
    title: "Menyiapkan serah terima",
    story:
      "Pekan ini saya mulai menyusun bahan serah terima: merangkum apa yang sudah dikerjakan, di mana kode disimpan, dan bagaimana alur kerja yang dipakai. Ternyata menjelaskan ulang pekerjaan sendiri butuh ketelitian tersendiri.",
    lesson: "Serah terima yang rapi dimulai jauh sebelum hari terakhir.",
  },
  {
    week: "Minggu 26 · 14–18 Des",
    title: "Sedang berjalan",
    story:
      "Pekan ini saya masih merapikan portofolio dan catatan akhir, termasuk memperbaiki detail seperti tanggal dan isi tiap minggu, sambil menyiapkan penutupan PKL pada 22 Desember.",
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
