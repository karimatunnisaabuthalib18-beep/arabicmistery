# Master Game Design Document — Arabic Mystery: The Secret Room
## Identitas
Educational escape room untuk SMP/MTs, materi bebas, bahasa pengantar Indonesia, teks Arab berharakat dan RTL. Dar Al-Asrar (دَارُ الْأَسْرَارِ). Tagline Every Word Unlocks a Secret. Logo The Key of Knowledge (buku dan kunci). Royal Mystery: #15192D, #292F47, #7654B3, #E8C580, #F5F1E8. Cinzel, Poppins, Noto Naskh Arabic. Stylized 3D Cartoon, visual 2.5D, ikon minimalis.
## Cerita
Pemain memilih avatar laki-laki/perempuan dan nama. Surat H. mengundang pemain ke Rumah Rahasia. Pintu terkunci. Nuri, burung hantu ramah dan sedikit jahil, memandu petualangan. Hakim, penjaga bijaksana, mengirim petunjuk anonim dan suara. Empat benda membuka ujian terakhir. Hakim mengungkap identitas dan menyerahkan Kitabul Ilmi. Semua pemain yang menyelesaikan cerita mendapat gelar Guardian of Arabic Knowledge. Hybrid storytelling: teks, suara karakter, musik, animasi ringan. Hybrid exploration: urutan membuka ruangan, dapat mengulang ruangan lama.
## Chapter dan gameplay
1. The Locked Entrance — kosakata benda; Hidden Object Hunt (5), Vocabulary Match (5); kunci emas membuka brankas.
2. The Secret Vault — angka dan warna; Number Decoder (5), Color Sequence (5); kristal biru memunculkan tulisan.
3. The Forgotten Library — arah dan letak; Where Is It? (5), Secret Path (5 instruksi); peta mengarahkan ke alat suara.
4. The Whispering Chamber — kata kerja dan aktivitas; Listen and Act (5), Action Sequence (5); segel membuka pintu terakhir.
5. The Final Secret — kalimat dan percakapan, review; Sentence Builder (5), Mystery Dialogue (5), Final Trial (5); gunakan semua 4 artefak, temui Hakim. Total 55 tantangan, 11 game.
Tanpa batas waktu, tanpa game over, percobaan tidak terbatas, feedback korektif, tiga tingkat bantuan Nuri, audio bisa diulang. Hotspot langsung serta tombol alternatif. Semua tantangan chapter wajib selesai untuk membuka chapter berikutnya. Simpan progres lokal. Audio menyimak tidak langsung menampilkan transkrip kecuali bantuan.
## Penilaian
100 XP benar pertama tanpa bantuan; 90 setelah salah tanpa bantuan; bantuan tertinggi 1/2/3 memberi 80/60/40 XP; belum selesai 0. Tidak ditumpuk, tidak negatif. Maksimum 5500. Nilai mandiri = benar pertama tanpa bantuan / jumlah tantangan x 100. Bintang setelah chapter selesai: >=90% 3, >=70% 2, lainnya 1. Maks 15 bintang. Simpan XP terbaik per chapter, tidak menjumlahkan pengulangan. Rank 0–999 Novice Explorer, 1000–1999 Junior Detective, 2000–2999 Mystery Solver, 3000–4499 Master Detective, 4500–5500 Legendary Guardian. Lencana First Step (chapter 1 selesai), Word Master/Code Breaker/Path Finder/Sharp Listener/Sentence Master (3 bintang chapter 1/2/3/4/5), Independent Mind (10 benar tanpa bantuan), Perfect Star (15 bintang), The Guardian (cerita selesai). Inventory menyimpan benda walau digunakan. Personal record + leaderboard lokal. Sertifikat PDF penghargaan game, bukan kompetensi resmi. Book of Knowledge interaktif berisi materi, gambar, pelafalan. Hasil per materi dan keseluruhan.
## UI/UX
16 jenis halaman: splash, landing, character selection, how to play, prologue, chapter map, room exploration, gameplay, inventory, chapter result, achievements, leaderboard, epilogue, final result, Book of Knowledge, settings. Hybrid Game Interface, responsif portrait/landscape, keyboard dan sentuhan, animasi bisa dinonaktifkan, pengaturan suara dan tulisan Arab. Sertifikat dari hasil akhir.
## Teknologi
React + Vite, CSS, LocalStorage tanpa database online, animasi ringan (CSS/Framer Motion sesuai kebutuhan), Lucide, jsPDF, HTML audio, WebP. GitHub dan Vercel. ZIP per versi. Tidak ada login; nama panggilan lokal. Data tidak sinkron lintas perangkat.
## Roadmap
V0.1 fondasi; V0.2 story & environment; V0.3 11 game/55 tantangan; V0.4 skor & rewards; V0.5 audio & cinematic; V0.6 learning & certificate; V0.9 QA; V1.0 final dan publikasi. V0.1 mencakup prolog dan peta dasar sebagai tambahan awal. Bank soal, naskah audio, hotspot, dan aset final belum diproduksi. Semua perlu diuji pada perangkat nyata.

## Implementasi V0.2
Mode eksplorasi sementara dengan 20 petunjuk (4 per ruangan); tidak mengubah rencana 55 tantangan resmi. Pembukaan ruangan berdasarkan penemuan seluruh petunjuk sementara, kemudian akan mengikuti hasil mini game pada V0.3. Aset SVG 2.5D dengan perspektif, gradasi, dan bayangan. Data profil menggunakan kunci penyimpanan V0.1 yang sama.
