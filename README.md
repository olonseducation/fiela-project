# FIELA

**Fun and Interactive English Learning Atlas** adalah aplikasi web pembelajaran bahasa Inggris interaktif. FIELA mengajak pelajar mempelajari kosakata melalui cerita, ilustrasi, latihan, dan permainan, sambil mengikuti perkembangan belajar mereka.

## Fitur

- Materi belajar disusun dalam unit bertema dengan kosakata dan cerita berbahasa Inggris serta terjemahan bahasa Indonesia.
- Latihan interaktif untuk mengulas kosakata dan mengevaluasi pelafalan.
- Ringkasan skor, bintang, koin, serta progres penyelesaian unit.
- Progres dan unit yang sedang dipelajari disimpan di browser agar sesi belajar dapat dilanjutkan.
- Data skor dapat disinkronkan ke Cloud Firestore.
- Antarmuka dibangun dengan React dan mendukung animasi serta aset audio.

## Teknologi

- React 19 dan TypeScript
- Vite 8
- Firebase / Cloud Firestore
- Motion dan Lucide React
- ESLint

## Persyaratan

- Node.js versi LTS yang kompatibel dengan Vite 8
- npm

## Memulai

1. Klon repositori dan masuk ke folder proyek.
2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka alamat lokal yang ditampilkan Vite di terminal.

## Perintah yang tersedia

| Perintah          | Kegunaan                                                   |
| ----------------- | ---------------------------------------------------------- |
| `npm run dev`     | Menjalankan server pengembangan                            |
| `npm run build`   | Memeriksa TypeScript dan membuat build produksi di `dist/` |
| `npm run preview` | Menyajikan build produksi secara lokal                     |
| `npm run lint`    | Menjalankan ESLint                                         |

## Struktur proyek

```text
src/
├── components/   # Halaman dan komponen antarmuka
├── data/         # Konten unit dan materi belajar
├── imports/      # Aset visual yang digunakan aplikasi
├── styles/       # Gaya global dan tema
├── types/        # Definisi tipe TypeScript
├── utils/        # Pengaturan audio dan utilitas pendukung
├── App.tsx       # Alur utama aplikasi dan pengelolaan progres
└── firebase.ts   # Inisialisasi Firebase dan Firestore
public/           # Ikon, manifest, dan aset statis
```

## Penyimpanan progres

Informasi progres belajar disimpan di `localStorage` browser, termasuk unit yang selesai, skor, dan posisi belajar terakhir. Saat terdapat skor, aplikasi juga mengirim atau memperbarui data pemain di koleksi Firestore `pelaut_fiela`.

Konfigurasi Firebase saat ini berada di `src/firebase.ts`. Untuk penggunaan di lingkungan lain, gunakan konfigurasi Firebase milik proyek yang sesuai dan kelola nilai konfigurasi melalui environment variables serta pengaturan hosting. Pastikan aturan keamanan Firestore membatasi akses sesuai kebutuhan aplikasi.

## Konten pembelajaran

Data unit utama berada di `src/data/unit.ts`. Komponen halaman belajar disimpan di `src/components/`, sedangkan utilitas audio dan pengelompokan kosakata berada di `src/utils/`.

## Build produksi

Buat build produksi dengan:

```bash
npm run build
```

Hasil build tersedia di folder `dist/` dan dapat diterbitkan melalui layanan hosting statis yang mendukung aplikasi single-page.

---

Dikembangkan sebagai bagian dari proyek OLONS Education.
