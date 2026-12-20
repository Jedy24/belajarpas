# BelajarPas — Kuis Gaya Belajar

Aplikasi kuis responsif berbahasa Indonesia untuk mengenali kecenderungan belajar Visual, Auditori, atau Kinestetik. Peserta menjawab delapan pertanyaan, mengisi nama dan email secara lokal di browser, lalu melihat hasil, skor, dan tips. Kuis ini adalah refleksi ringan, bukan diagnosis atau penilaian kemampuan.

## Teknologi

- Frontend: Next.js App Router, React, TypeScript, Tailwind CSS, Lucide React.
- Backend: Node.js, Express, TypeScript, REST API.
- Database: MySQL dan mysql2 dengan prepared statements.

## Struktur

```text
frontend/src/app/       halaman beranda, kuis, hasil, gaya global
frontend/src/services/  client API
frontend/src/types/     tipe data kuis
backend/src/config/     koneksi database
backend/src/routes/     endpoint API
backend/src/services/   query dan perhitungan hasil
backend/database/       schema dan data awal
```

## Menjalankan secara lokal

1. Pasang Node.js 18+ dan MySQL 8+.
2. Buat tabel dan muat data awal: `mysql -u root -p < backend/database/schema.sql`, lalu `mysql -u root -p belajarpas < backend/database/seed.sql`.
3. Salin `backend/.env.example` menjadi `backend/.env`, lalu atur kredensial MySQL.
4. Di terminal pertama jalankan `cd backend`, `npm install`, lalu `npm run dev`.
5. Di terminal kedua jalankan `cd frontend`, `npm install`, lalu (opsional) buat `frontend/.env.local` dengan `NEXT_PUBLIC_API_URL=http://localhost:4000/api`; jalankan `npm run dev`.
6. Buka `http://localhost:3000`.

Untuk membuat tabel dan mengisi data awal secara otomatis, jalankan dari folder `backend` setelah environment database siap:

```powershell
npm run build
npm run db:migrate
```

Perintah migration membaca `database/schema.sql` dan `database/seed.sql`, lalu menjalankannya berurutan. Untuk Railway, jalankan `npm run db:migrate` dari shell service backend setelah deployment selesai; pastikan variabel koneksi database tersedia dan `DB_NAME=belajarpas`.

## Environment backend

`PORT` (default 4000), `FRONTEND_URL` (default `http://localhost:3000`), `DB_HOST`, `DB_PORT` (default 3306), `DB_USER`, `DB_PASSWORD`, dan `DB_NAME` (default `belajarpas`). Frontend menerima `NEXT_PUBLIC_API_URL`.

## API

- `GET /health` — pemeriksaan server.
- `GET /api/questions` — pertanyaan dan pilihan tanpa kategori scoring.
- `POST /api/quiz/result` — body `{"answers":[1,4,7,10,13,16,19,22]}` dengan ID pilihan sesuai database. Menghasilkan skor kategori dan informasi gaya dengan skor tertinggi; jika seri, semua kategori seri disertakan.

Backend memastikan jumlah jawaban sama dengan jumlah pertanyaan dan setiap ID pilihan ada. Query menggunakan parameter. Informasi nama/email tidak dikirim ke server atau disimpan.

## Alur kerja dan catatan pengembangan

1. Buat skema relasional dan seed untuk tiga gaya, delapan pertanyaan, dan 24 pilihan.
2. Buat REST API untuk menyajikan kuis dan menghitung seluruh skor dari jawaban tersimpan di MySQL.
3. Buat landing page, kuis satu pertanyaan per layar, validasi identitas di browser, dan tampilan hasil responsif.
4. Hubungkan frontend ke API dan sertakan instruksi setup lokal.

Tools AI yang digunakan: Codex untuk menyusun struktur, implementasi, dan dokumentasi. Prompt utama: “Bangun BelajarPas — Kuis Gaya Belajar sesuai spesifikasi lengkap: Next.js dan Express TypeScript terpisah, MySQL, delapan pertanyaan, penghitungan hasil backend, form nama/email lokal, landing page responsif, dan README.”

Fitur yang telah dibuat: landing page, kuis 8 pertanyaan dengan navigasi/progres, validasi nama/email, hasil termasuk skor dan tie, API, schema, seed, konfigurasi environment dan README. Belum diverifikasi terhadap server MySQL lokal atau diuji melalui browser.
