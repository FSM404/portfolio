# Portofolio Perjalanan Magang — Fauzan Sammy Mochtar

Portofolio satu halaman bertema **peta perjalanan magang** untuk Fauzan Sammy Mochtar, **Intern Fullstack di BeOne Optima Solusi**. Dibangun dengan React + Vite + TypeScript dan di-deploy ke GitHub Pages.

## Menjalankan lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Menambahkan foto

Foto diri asli ada di `public/photo.jpg` (sudah dibersihkan dari metadata). Hero memakai varian responsif:

- `public/photo-480.webp` (~28 KB) untuk ponsel
- `public/photo-960.webp` (~77 KB) untuk layar besar
- `public/photo-hd.webp` (~257 KB, 2400×3200) hanya sebagai kandidat densitas tertinggi

`srcSet` memilih ukuran yang sesuai, jadi browser tidak perlu mendekode gambar 2400×3200 pada layar normal.

Jika varian foto hilang, tampilan jatuh ke `public/photo-placeholder.svg` sebagai cadangan.

Pastikan latar foto tidak memperlihatkan monitor, dokumen, papan tulis, atau informasi sensitif orang lain.

## Logo & warna brand

Logo BeOne Optima Solusi ada di `public/`:

- `beone-logo-dark.png` dan `beone-logo-white.png` — wordmark resmi untuk latar terang/gelap (berganti otomatis mengikuti tema).
- `beone-mark.png` — ikon berlian dipakai di badge peran pada hero.

Warna situs mengikuti palet brand yang dipakai di beonesolution.com: merah `#BA0001` sebagai aksen, abu `#596164` untuk teks sekunder, dan `#111518` untuk teks/latar gelap. Logo dan nama BeOne Optima Solusi adalah merek dagang perusahaan dan dipakai di sini untuk menandai tempat magang.

## Mengubah konten

Semua teks ada di `src/data.ts`:

- `profile` — nama, tagline, tentang saya, dan kontak.
- `projects` — daftar proyek magang.
- `timeline` — jurnal per minggu.
- `skillsBefore` / `skillsAfter` — perbandingan skill.

Proyek ditulis secara umum: **masalah → peran → proses → hasil**. Tidak ada source code internal, kredensial, endpoint sensitif, JID, atau data klien di repo ini.

Bagian kontak masih memuat placeholder LinkedIn karena URL profil belum tersedia. Ganti `contacts.linkedin` dan `contacts.linkedinLabel` di `src/data.ts` setelah profil siap.

## Deploy ke GitHub Pages

1. Buat repository GitHub dengan nama `portfolio` di akun `FSM404`.
2. Push branch `main` ke repository tersebut.
3. Di **Settings → Pages**, pilih **GitHub Actions** sebagai source.
4. Workflow `.github/workflows/deploy.yml` akan build dan publish otomatis.

Alamat akhir: `https://fsm404.github.io/portfolio/`

`vite.config.ts` sudah memakai `base: "/portfolio/"`, jadi aset tidak rusak saat diakses dari path project.

## Agar ditemukan Google (SEO)

Halaman sudah menyertakan judul dan deskripsi yang jelas, `canonical`, meta `robots`, Open Graph + Twitter Card, gambar bagikan 1200×630, favicon, serta data terstruktur JSON-LD (`Person`, `WebSite`, `ProfilePage`). `public/robots.txt` mengizinkan crawler dan `public/sitemap.xml` berisi satu URL utama.

Setelah deploy:

1. Buka [Google Search Console](https://search.google.com/search-console) → **Add property** → **URL prefix** → `https://fsm404.github.io/portfolio/`.
2. Verifikasi kepemilikan dengan meta tag atau file HTML. Untuk file, taruh di `public/` lalu push ulang.
3. Buka menu **Sitemaps**, submit `https://fsm404.github.io/portfolio/sitemap.xml`.
4. Gunakan **URL Inspection** → **Request indexing** untuk halaman utama.
5. Cek dengan pencarian `site:fsm404.github.io/portfolio`. Pengindeksan bisa memakan beberapa hari.

Kalau nanti pindah ke domain sendiri, ganti semua URL `https://fsm404.github.io/portfolio/` di `index.html`, `public/sitemap.xml`, dan `public/robots.txt`, lalu submit ulang sitemap.

## Aksesibilitas & performa

- Navigasi keyboard: skip link, focus ring, dan semua titik timeline adalah tombol.
- Teks alternatif ada pada gambar.
- Mode terang/gelap mengikuti preferensi sistem dan bisa diubah manual. Tema diterapkan sebelum render supaya tidak berkedip.
- Animasi mengikuti `prefers-reduced-motion`.
- Navigasi menandai bagian yang sedang aktif (`aria-current`) dan menampilkan progress baca di bawah header.
- Progres titik timeline yang sudah dibuka disimpan di `localStorage`, jadi tidak hilang saat halaman dimuat ulang.
- Tombol kembali ke atas muncul otomatis setelah menggulir cukup jauh.
- Ikon memakai SVG inline lokal (bukan emoji), sehingga warna mengikuti tema dan tidak ada library ikon pihak ketiga.
- Tidak ada font atau library UI pihak ketiga; selain logo BeOne, seluruh aset dibuat lokal.

## Lisensi & sumber

Seluruh kode, teks, dan ilustrasi placeholder dibuat untuk tugas ini. Tidak ada aset berbayar atau berlisensi terbatas. Asisten AI dipakai sebagai alat bantu scaffolding; setiap bagian kode dapat dijelaskan saat demo.
