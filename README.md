# Arabic Mystery

Petualangan edukasi Bahasa Arab untuk SMP/MTs (React + Vite). Proyek ini dipublikasikan lewat **GitHub + Vercel**: kode disimpan di GitHub, Vercel membangun dan menayangkannya otomatis setiap ada push.

## Deploy lewat GitHub + Vercel

### Sekali saja di awal

1. **Buat repo kosong di GitHub**, misalnya `arabic-mystery`. Jangan centang README, .gitignore, atau license otomatis.
2. **Push proyek ini ke repo tersebut.** Jalankan dari *dalam* folder `arabic-mystery` (folder yang berisi `package.json`):

   ```bash
   git init
   git add .
   git commit -m "Arabic Mystery V0.6.1"
   git branch -M main
   git remote add origin https://github.com/USERNAME/arabic-mystery.git
   git push -u origin main
   ```

   GitHub Desktop atau tombol *Publish to GitHub* di VS Code juga bisa. Upload lewat web GitHub dibatasi 100 file per kali, jadi git lebih praktis untuk proyek ini.
3. **Hubungkan ke Vercel.** Buka vercel.com, pilih *Add New → Project*, lalu *Import* repo tadi. Pengaturan terbaca otomatis dari `vercel.json` (Vite, `npm run build`, output `dist`). Pastikan *Root Directory* adalah `./`, lalu klik **Deploy**.
4. **Buat MP3 pelafalan** (lihat bagian berikutnya), karena file ini tidak ikut di ZIP.

### Setelahnya

- Push ke `main` → Vercel otomatis deploy ke produksi.
- Push ke branch lain atau buka pull request → Vercel membuat URL preview.
- GitHub Actions (`CI`) menjalankan `npm test` dan `npm run build` di setiap push dan pull request, sehingga error ketahuan sebelum dilihat siswa.

Tidak perlu Vercel CLI, tidak perlu `npm run build` di laptop, dan tidak perlu mengunggah folder `dist`.

## MP3 pelafalan Arab

Aplikasi memakai 107 file pelafalan (`ar-001.mp3` sampai `ar-107.mp3`) di `public/assets/audio/arabic/`. File ini harus ada di repo; kalau tidak, tombol suara menampilkan pesan bahwa audio belum tersedia.

**Cara termudah, semuanya di GitHub:**

1. Buka repo di GitHub → tab **Actions** → **Generate Arabic audio** → **Run workflow**.
2. Tunggu sampai selesai. Workflow membuat MP3 dengan `node-edge-tts`, meng-commit-nya ke `main`, lalu Vercel otomatis deploy ulang.
3. Jika ada yang gagal, jalankan workflow lagi. File yang sudah valid dilewati, hanya yang kurang yang dibuat.

Catatan:

- Layanan Edge TTS tidak resmi dan bisa berubah atau menolak permintaan. Jika workflow terus gagal, buat MP3 di laptop dengan `npm run audio`, lalu commit dan push folder `public/assets/audio/arabic/`.
- Jika Anda sudah punya 91 MP3 lama dari V0.5.1/V0.6, taruh di `public/assets/audio/arabic/` sebelum push pertama (nama `ar-001.mp3` sampai `ar-091.mp3`). Workflow kemudian hanya membuat 16 file sisanya. Nomor file tetap sama karena urutannya dikunci oleh `src/data/voice-legacy.json`.
- Periksa pelafalan bersama guru Bahasa Arab sebelum dipakai di kelas.

## Pengembangan lokal (opsional)

Hanya jika ingin mengubah kode di komputer sendiri. Butuh Node 24. Di Windows PowerShell, pakai `npm.cmd` sebagai ganti `npm`.

```bash
npm install
npm run dev      # buka alamat Local yang tampil
npm test         # tes logika
```

Progres, nama, dan avatar disimpan di LocalStorage browser, jadi terikat pada alamat situs. Progres di `localhost`, di URL Vercel produksi, dan di tiap URL preview tidak saling terbawa.

## Catatan versi

**V0.4.** Empat petunjuk per ruangan dilanjutkan dengan 10/10/10/10/15 tantangan. Progres petunjuk lama tetap ada, namun chapter berikutnya harus dibuka dengan menyelesaikan soal. V0.4 menyimpan skor terbaik per chapter lengkap, bukan akumulasi pengulangan. Riwayat mencatat hasil aktual setiap percobaan chapter sejak V0.4. Hasil V0.3 yang sudah tersimpan tetap dipertahankan sebagai baseline; riwayat lama tidak dapat direkonstruksi. Nama, avatar, dan progres disimpan lokal. Tidak ada timer. Soal salah bisa diulang. Bantuan bertingkat mengurangi XP sesuai GDD. Ilustrasi tetap SVG 2.5D. Hidden Object menggunakan papan benda di atas latar ruangan; Vocabulary Match berupa pemilihan kartu kata dan gambar per soal. Final Trial berupa tantangan identifikasi artefak dan instruksi, belum animasi pemasangan artefak. Penghargaan, nilai mandiri, inventory dan peringkat lokal tersedia.

**V0.5 – Audio & Cinematic.** Buka Pengaturan, aktifkan Musik latar (nonaktif secara default), lalu atur volume musik, efek, dan pelafalan secara terpisah. Tombol speaker di navigasi membisukan semua kanal. Musik original lokal (`public/assets/audio/mystery.mp3`) dan efek sintetis Web Audio tidak memerlukan layanan eksternal. Untuk soal menyimak, tombol Bantuan teks tetap tersedia dan dihitung sebagai bantuan. Animasi CSS Nuri/Hakim, partikel, dan transisi dapat dimatikan. Ilustrasi tetap 2.5D, bukan model 3D. Musik dan efek suara perlu diuji langsung pada perangkat.

**V0.5.1 – Audio Fix.** Pelafalan memakai MP3 lokal (bukan suara browser/OS) yang dibuat dengan `node-edge-tts`. Tes otomatis memakai mock `Audio`, bukan tes suara nyata.

**V0.6.** Buku dan Rekap ada di navigasi; sertifikat dan epilog terbuka setelah semua chapter selesai. Dialog cetak menyediakan Save as PDF. 91 MP3 pelafalan asli dipertahankan dengan indeks yang stabil (`npm run audio:import` menyalin file lama dari folder versi sebelumnya, hanya diperlukan jika bekerja lokal).

**V0.6.1 – Color Expansion.** 55 tantangan tetap, dan palet 12 warna ditambahkan ke Chapter 2. Pilihan jawaban diacak setiap kali tantangan dibuka. Book of Knowledge memuat entri beraudio untuk semua 12 warna (16 MP3 baru, total 107).
