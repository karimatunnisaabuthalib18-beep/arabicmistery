# Arabic Mystery V0.4
Paket lengkap React + Vite. Ekstrak ZIP, buka folder arabic-mystery (yang berisi package.json) di VS Code. Terminal Windows:

```powershell
npm.cmd install
npm.cmd run dev
```
Buka alamat Local yang tampil. Untuk pengujian: `npm.cmd test`. Untuk publikasi: `npm.cmd run build`, output `dist` (Vercel preset Vite).

V0.4 mempertahankan semua aset dan eksplorasi V0.2. Empat petunjuk per ruangan dilanjutkan dengan 10/10/10/10/15 tantangan. Progres petunjuk lama tetap ada, namun chapter berikutnya harus dibuka dengan menyelesaikan soal. V0.4 menyimpan skor terbaik per chapter lengkap, bukan akumulasi pengulangan. Riwayat mencatat hasil aktual setiap percobaan chapter sejak V0.4. Hasil V0.3 yang sudah tersimpan tetap dipertahankan sebagai baseline; riwayat lama tidak dapat direkonstruksi. Nama, avatar, dan progres disimpan lokal. Tidak ada timer. Soal salah bisa diulang. Bantuan bertingkat mengurangi XP sesuai GDD.

Latihan menyimak menggunakan speechSynthesis apabila perangkat menyediakan suara Arab; jika tidak, tombol bantuan teks tersedia dan mengurangi XP. Belum ada rekaman audio bawaan. Ilustrasi tetap SVG 2.5D. Hidden Object menggunakan papan benda di atas latar ruangan; Vocabulary Match berupa pemilihan kartu kata dan gambar per soal. Final Trial berupa tantangan identifikasi artefak dan instruksi, belum animasi pemasangan artefak. Penghargaan, nilai mandiri, inventory dan peringkat lokal tersedia. Sertifikat, buku interaktif dan epilog sinematik menyusul. Build/browser belum dapat diuji di lingkungan pembuat karena dependensi npm tidak tersedia.

## V0.5 – Audio & Cinematic
Buka Pengaturan, aktifkan Musik latar (nonaktif secara default), lalu atur volume musik, efek, dan pelafalan secara terpisah. Tombol speaker di navigasi membisukan semua kanal. Musik original lokal (`public/assets/audio/mystery.mp3`) dan efek sintetis Web Audio tidak memerlukan layanan eksternal. Pelafalan memakai voice Arab browser/OS; bila tidak tersedia, pesan bantuan muncul. Untuk soal menyimak, tombol Bantuan teks tetap tersedia dan dihitung sebagai bantuan. Animasi CSS Nuri/Hakim, partikel, dan transisi dapat dimatikan. Ilustrasi tetap 2.5D, bukan model 3D. Data profil menggunakan kunci LocalStorage yang sama seperti V0.4. Gunakan alamat localhost dan browser yang sama untuk mempertahankan progres. Jalankan `npm.cmd install`, `npm.cmd run dev`, dan buka alamat Local. `npm.cmd test` menjalankan tes logika. Musik dan efek suara perlu diuji langsung pada perangkat.

## V0.5.1 Audio Fix (persiapan audio lokal)
Windows PowerShell, dari folder yang berisi package.json:
1. npm.cmd install
2. npm.cmd run audio
3. npm.cmd run dev

Langkah 2 membutuhkan internet sekali untuk membuat 91 MP3 via node-edge-tts (layanan Edge online tidak resmi, dapat berubah/gagal). Tidak perlu paket suara Windows. Jika gagal, ulangi perintah audio; file valid yang sudah ada dilewati. Tunggu pesan AUDIO READY. Audio disimpan dalam public/assets/audio/arabic; sertakan file itu saat publikasi. Periksa pelafalan bersama guru Bahasa Arab sebelum digunakan di kelas. ZIP awal tidak memuat MP3 pelafalan karena layanan sintesis tidak dapat dijangkau dari lingkungan pembuat ZIP. Tes lokal menggunakan mock Audio, bukan tes suara nyata.

## V0.6 upgrade (Windows)
Keep the V0.5.1 folder in Downloads alongside the extracted V0.6 folder. Open the new folder in VS Code, run `cd arabic-mystery`, `npm.cmd install`, then `npm.cmd run audio:import`. This copies the existing 91 MP3s without calling the audio service. If the old folder is elsewhere, pass its full audio directory as an argument: `npm.cmd run audio:import -- "C:\path\to\old\arabic-mystery\public\assets\audio\arabic"`. Verify 91/91 before running `npm.cmd run dev`. Do not delete the old folder until the import and playback are checked. Use the same browser and localhost port to retain progress. Buku and Rekap are in the navigation; certificate and epilogue unlock after all chapters. Print dialog provides Save as PDF. Audio files generated on your laptop are not bundled in this ZIP.


## V0.6.1 Color Expansion (Windows)
This update keeps the 55 challenges and adds a 12-color palette to Chapter 2. The answer choices are shuffled each time a challenge opens. Book of Knowledge now contains audio-enabled entries for all 12 colors.

To preserve the existing 91 MP3 files, keep the extracted V0.6 folder next to the extracted V0.6.1 folder. In VS Code open the V0.6.1 folder, then run `cd arabic-mystery`, `npm.cmd install`, and `npm.cmd run audio:import`. The importer copies only the original 91 MP3 files and preserves their original indexes. Then run `npm.cmd run audio`; the generator skips valid existing MP3s and creates only newly added color-word and color-sequence audio. Finally run `npm.cmd run dev`.

If V0.6 was deleted, use the V0.5.1 audio folder instead by passing the full path to its `public\assets\audio\arabic` directory to `npm.cmd run audio:import -- "C:\path\to\audio\arabic"`. Do not run the audio generator until the 91/91 import succeeds if the goal is to avoid recreating them.
