# Arabic Mystery: The Secret Room — V0.9 QA Candidate

Game edukasi Bahasa Arab bertema *mystery escape room* untuk SMP/MTs. Versi ini melanjutkan fondasi V0.6.1 tanpa merombak mekanisme permainan yang sudah digunakan.

## Isi proyek

- 5 chapter dan 11 mini-game.
- 55 tantangan dengan materi kosakata benda, angka, warna, arah/letak, instruksi, kalimat, dan percakapan.
- Eksplorasi 5 ruangan dengan 4 petunjuk per ruangan.
- Profil lokal dengan avatar dan nama panggilan.
- XP, nilai mandiri, bintang, lencana, inventory, riwayat, dan leaderboard lokal.
- Book of Knowledge, rekap pembelajaran, epilog, dan sertifikat permainan yang dapat dicetak sebagai PDF.
- Musik latar, efek suara, serta katalog 107 target pelafalan Arab.
- Pengaturan audio, ukuran tulisan Arab, dan animasi.

## Menjalankan di Windows

Buka folder proyek **`arabic-mystery` yang berisi `package.json`** di VS Code. Buka Terminal → New Terminal, lalu jalankan:

```powershell
npm.cmd install
npm.cmd run dev
```

Buka alamat `Local` yang ditampilkan Vite (biasanya `http://localhost:5173/`). Biarkan terminal Vite tetap berjalan selama game digunakan.

## QA sebelum rilis

Jalankan dari folder yang sama:

```powershell
npm.cmd test
npm.cmd run build
```

- `npm.cmd test` menjalankan pengujian logika menggunakan Node.js test runner.
- `npm.cmd run build` membuat paket produksi di folder `dist`.
- Jika build berhasil, `dist` adalah folder yang dipublikasikan ke Vercel.

## Audio pelafalan — PENTING

Katalog proyek memetakan **107 target pelafalan** ke file `public/assets/audio/arabic/ar-001.mp3` sampai `ar-107.mp3`.

ZIP source yang digunakan untuk QA ini tidak menyertakan file MP3 pelafalan tersebut. Musik latar `public/assets/audio/mystery.mp3` tetap disertakan. **Jangan menimpa atau menghapus folder audio lokal yang sudah berisi 107 MP3.** Pertahankan folder `public/assets/audio/arabic` dari proyek lokal yang selama ini digunakan.

Jika file pelafalan belum tersedia, gunakan salah satu cara berikut:

1. Salin folder `public/assets/audio/arabic` dari proyek V0.6/V0.6.1 lama yang sudah memiliki audio; atau
2. Jalankan `npm.cmd run audio:import` dengan sumber audio lama yang sesuai; atau
3. Jalankan `npm.cmd run audio` untuk membuat file yang belum tersedia (memerlukan koneksi internet dan layanan Edge TTS; layanan eksternal dapat berubah).

Sebelum rilis, pastikan jumlah file `ar-001.mp3` sampai `ar-107.mp3` lengkap. Jangan mengandalkan hasil tes otomatis sebagai bukti suara sudah terdengar di perangkat.

## Publikasi ke Vercel

1. Simpan seluruh proyek ke repository GitHub.
2. Pastikan folder `public/assets/audio/arabic` berisi 107 MP3 sebelum commit/publikasi.
3. Import repository di Vercel.
4. Framework Preset: **Vite**.
5. Build Command: `npm run build`.
6. Output Directory: `dist`.
7. Deploy, lalu uji halaman, gambar, audio, progres, dan sertifikat pada URL deployment.

## Penyimpanan progres

Profil dan progres disimpan di `localStorage` browser dengan kunci `arabic-mystery-v1`. Gunakan browser dan origin yang sama untuk melanjutkan progres. Data lokal tidak otomatis tersinkron lintas perangkat atau browser. Hapus data hanya melalui menu Pengaturan jika memang ingin memulai ulang.

## Status versi

- V0.6.1: perluasan palet 12 warna pada Chapter 2; total tetap 55 tantangan.
- V0.9: tahap QA dan finalisasi rilis. Tidak ada perombakan fitur inti pada tahap ini.
- V1.0: ditetapkan setelah tes otomatis, build produksi, kelengkapan 107 audio, dan pemeriksaan langsung pada URL deployment selesai.

Lihat `QA-REPORT.md` untuk hasil QA yang sudah dijalankan dan pekerjaan rilis yang masih harus diselesaikan.
