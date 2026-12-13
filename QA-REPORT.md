# Arabic Mystery V0.9 — QA Report

## Cakupan yang diperiksa

QA dilakukan pada source ZIP `Arabic-Mystery-V0.6.1(1).zip` yang diunggah untuk melanjutkan proyek. Source tersebut berisi React + Vite, 5 chapter, 11 game, 55 tantangan, sistem progres/reward, eksplorasi, audio, Book of Knowledge, rekap, dan sertifikat.

## Hasil pengujian otomatis

Perintah yang dijalankan:

```powershell
npm test
```

Hasil: **22 tes lulus, 0 gagal, 0 dilewati.**

Area yang tercakup oleh tes:

- Migrasi dan penyimpanan profil/pengaturan.
- Pengaturan volume, mute, musik, dan perilaku audio lokal melalui mock.
- Struktur 5 chapter, 11 game, 55 pertanyaan unik, dan distribusi 10/10/10/10/15.
- Validasi progres eksplorasi dan pembukaan chapter.
- Perhitungan XP, bintang, nilai mandiri, peringkat, dan lencana.
- Perilaku replay: hasil terbaik tetap tersimpan dan riwayat mencatat percobaan aktual.
- Katalog target pelafalan Arab: 91 indeks lama dipertahankan dan katalog saat ini berisi 107 target unik.
- Kehadiran 12 warna dan pemetaan audio untuk target teks Arab.

## Batasan verifikasi pada lingkungan QA ini

- Build produksi **belum dapat diverifikasi** di lingkungan ini karena dependensi Vite tidak tersedia dan pemasangan paket tidak selesai. Jalankan `npm.cmd run build` di komputer proyek yang sudah memiliki dependensi.
- ZIP yang diperiksa hanya berisi musik latar `mystery.mp3`; 107 file MP3 pelafalan Arab tidak ada di dalam ZIP. Catatan README menyebutkan bahwa file tersebut dibuat/disalin pada komputer pengguna. Pertahankan folder audio lokal yang sudah lengkap.
- Tes audio otomatis menggunakan mock `Audio`; tes tersebut tidak membuktikan suara benar-benar terdengar pada browser/perangkat.
- Pemeriksaan akhir URL Vercel harus dilakukan setelah deploy.

## Gerbang rilis V1.0

- [x] Source dan struktur proyek berhasil dibaca.
- [x] 22 tes otomatis lulus.
- [x] 5 chapter, 11 game, 55 tantangan tervalidasi.
- [x] Katalog pelafalan memuat 107 target unik.
- [ ] Folder lokal berisi 107 MP3 pelafalan (`ar-001.mp3`–`ar-107.mp3`).
- [ ] `npm.cmd run build` berhasil di komputer pengguna.
- [ ] Uji suara Arab nyata pada browser/perangkat.
- [ ] Deploy ke Vercel dan uji URL publik.

**Kesimpulan:** source lulus pemeriksaan logika otomatis dan layak dilanjutkan ke gerbang build serta rilis. V0.9 ini adalah kandidat QA, belum dinyatakan sebagai V1.0 final sebelum butir yang belum dicentang selesai.
