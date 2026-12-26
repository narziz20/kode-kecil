# Kode Kecil — 1.685 Petualangan Logika

Permainan logika berbahasa Indonesia untuk anak usia 6 tahun ke atas bersama pendamping. Masukkan nama panggilan, pilih teman hewan, lalu pilih satu dari **21 permainan** dan mulai dari level pertama. Setiap kemenangan membuka level berikutnya di permainan yang sama. Bimo bisa diajak tos, kartu bisa diseret atau diketuk, dan setiap misi punya petunjuk suara serta visual.

## Langsung main

Ekstrak `kode-kecil-offline.zip`, lalu buka `index.html` di browser. Tidak perlu memasang Flutter, Node, database, atau aplikasi tambahan. Pilihan satu berkas: buka `dist/kode-kecil-1000.html`; semua kode dan tampilan game baru sudah tertanam di dalamnya.

Jika ingin memakai server lokal, dari folder proyek ini jalankan:

```sh
python3 -m http.server 4173 --directory dist
```

Lalu buka http://localhost:4173. Progres berbasis alamat browser: versi file, localhost, dan hosting merupakan penyimpanan yang berbeda. Gunakan cadangan/impor progres untuk memindahkannya.

## Daftar permainan

| Permainan | Tantangan |
| --- | --- |
| Jalan Piknik | Seret jalan lurus, tikungan, pertigaan, dan perempatan ke peta. Ketuk untuk memutar, lalu jalankan mobil untuk mengambil bekal dan sampai ke tempat piknik. |
| Pesta Gerak | Tiru tarian Momo dengan mengelompokkan gerakan dan mengatur jumlah pengulangan. |
| Kafe Si Koki | Susun aturan untuk mengantar pesanan. Gabungkan syarat DAN, ATAU, dan perhatikan urutan aturan. |
| Roket Kembar | Program dua roket yang terbang bersamaan. Atur kapan maju, melompat, dan menunggu agar keduanya tiba bersama. |
| Lab Ramuan | Ubah isi botol untuk mengenal variabel. Tambah, kurangi, pindahkan, tukar atau gandakan jumlah tetes. |
| Pasangan Rahasia | Ingat letak kartu; cocokkan gambar **dan** warna, 3 sampai 12 pasang. |
| Rumah yang Cocok | Kelompokkan berdasarkan warna, jenis, kombinasi atribut, hingga aturan DAN/ATAU/BUKAN. |
| Kereta Pola | Lengkapi pola AB, ABC, AAB, ABAC, hingga siklus gambar dan warna yang berbeda. |
| Studio Puzzle | Tukar potongan untuk menyusun gambar, dari 2×2 sampai 4×4. |
| Kebun Logika | Isi papan 3×3 atau 4×4 tanpa pengulangan pada baris/kolom; petunjuk memiliki satu solusi. |
| Pabrik Ajaib | Susun transformasi warna, gambar, ukuran, pengulangan, dan kondisi pada beberapa masukan. |
| Jelajah Bimo | Rencanakan jalur, hindari rintangan, ambil bintang dengan instruksi kondisi. |
| Orkestra Kode | Susun irama visual, ringkas dengan pengulangan, buat dan panggil fungsi/jurus. |
| Detektif Cilik | Gabungkan petunjuk positif/negatif, ukuran, warna, jenis, dan atribut bintang. |
| Bekal Seimbang | Cari kombinasi nilai titik untuk satu atau dua tas, dengan batas jumlah barang di tingkat terakhir. |
| Sebab Akibat | Pilih gambar yang menjawab situasi sehari-hari, satu pertanyaan setiap kali. |
| Urutan Cerita | Susun langkah kegiatan sehari-hari dari awal hingga akhir. |
| Detektif Kode | Temukan dan perbaiki langkah yang tertukar. |
| Piksel Ajaib | Tiru 100 gambar unik di papan dari 6×6 sampai 14×14 kotak. |
| Aliran Air | Putar pipa dan hubungkan tangki ke satu hingga tiga tanaman di papan dari 4×4 sampai 7×7. |
| Lampu Ajaib | Nyalakan tiga hingga tujuh bintang memakai sakelar yang bisa memengaruhi beberapa lampu sekaligus. |

20 tema mencakup safari, laut, dinosaurus, peternakan, angkasa, hewan peliharaan, kutub, buah, kendaraan, hutan, bunga, robot, musik, cuaca, dongeng, dapur, olahraga, seni, pantai, dan kebun serangga.

## Jenjang dan sesi

Lima tingkat utama adalah Kenalan, Mencoba, Merancang, Menalar, dan Berkreasi. Sebab Akibat, Urutan Cerita, dan Detektif Kode masing-masing memiliki 15 level. Jalan Piknik memiliki 100 level dalam 10 bab. Pesta Gerak, Kafe Si Koki, Roket Kembar, dan Lab Ramuan masing-masing memiliki 50 level, dengan 10 level per tingkat. Tiga belas permainan lain masing-masing memiliki 100 level utama, dengan 20 level per tingkat.

**Tantangan Jagoan** menambahkan level 101–110 untuk empat permainan. Jelajah Bimo punya rute bercabang, Kereta Pola memakai rangkaian lebih panjang, Kebun Logika menyisakan lebih sedikit petunjuk, dan Pasangan Rahasia mencapai 12 pasang kartu. Totalnya 1.685 misi. ID 0–1634 tetap terhubung ke misi lama.

Untuk sesi singkat, coba 5 menit bermain dengan benda nyata, 10 menit bermain bersama Bimo, dan 5 menit bercerita. Sesuaikan dengan anak. Tidak ada batas waktu atau penalti untuk jawaban yang belum tepat.

Buka menu **Pendamping** untuk mengunduh panduan semua misi atau melihat saran kegiatan tanpa layar. `PANDUAN-1000-MISI.md` tetap tersedia sebagai arsip untuk 1.000 misi awal.

## Progres dan aksesibilitas

Setiap pemain punya nama panggilan, avatar, bintang, level terbuka, permainan terakhir, dan favorit sendiri. Ketuk **nama di sebelah bintang** untuk berpindah atau menambah pemain. Jika hanya ada satu pemain, aplikasi langsung memuat profil itu. Jika ada beberapa pemain, pilih nama saat aplikasi dibuka. Perbedaan huruf besar dan spasi berlebih dianggap sama. Pakai nama panggilan unik jika dua anak bernama sama.

Progres tersimpan di `localStorage` pada browser ini dengan kunci `kode-kecil-pemain-v1`. Tidak perlu akun, server, atau Supabase. Profil lokal bisa dipilih siapa pun di browser yang sama. Saat pertama kali membuat profil, nama pertama mendapat progres dan favorit lama dari `kode-kecil-v3` dan `kode-kecil-favorites`. Pemain baru berikutnya mulai dari nol.

Buka **Pendamping → Cadangkan progres** untuk menyimpan berkas JSON pemain yang sedang aktif. Untuk pindah perangkat, buat atau pilih nama yang sama lalu pilih **Impor progres**. Bintang dan favorit digabungkan tanpa menghitung ulang misi yang sama. Cadangan versi 3 belum memuat nama, jadi pilih pemain yang benar sebelum mengimpor. Jika penyimpanan browser diblokir, unduh cadangan sebelum menutup permainan. Menghapus data situs juga menghapus profil lokal.

Tombol besar, petunjuk singkat, tanda bentuk pada warna, dan dukungan pengurangan gerakan. Suara petunjuk menggunakan Web Speech API jika tersedia; irama memakai Web Audio. Seluruh game baru dapat berjalan offline tanpa suara dan tanpa font/aset eksternal. Ilustrasi permainan, ikon petunjuk, dan latar memakai SVG lokal. Font Fredoka disertakan bersama lisensi SIL Open Font License di `dist/fredoka-license.txt`.

Buka 40 misi lama lewat menu Pendamping agar progres klasik mengikuti pemain yang dipilih. Bintang klasik dihitung terpisah dari 1.685 misi utama dan memiliki cadangan sendiri. Membuka `classic/index.html` langsung memakai progres klasik awal milik pemain pertama. File satu-berkas yang dipindahkan sendiri tetap menjalankan 1.685 misi, tetapi tautan versi lama memerlukan folder `classic` dari ZIP.

## Struktur sumber dan pemeriksaan

- `dist/engine.js`, `dist/lessons.js` dan `dist/pixel.js` mengatur 1.145 misi awal.
- `dist/flow.js`, `dist/lights.js` dan `dist/advanced.js` menambahkan 240 misi berikutnya.
- `dist/coding.js` menghubungkan 300 misi di `dance.js`, `cafe.js`, `rocket.js`, `potion.js` dan `picnic.js` dengan jalur level dan pemutar animasi.
- `dist/art.js` dan `dist/pictures.js` menyediakan maskot, ikon, 80 objek tema, dan ilustrasi aktivitas dari modul SVG lokal.
- `dist/journey.js` mengatur kategori Logika, Koding, Kreasi dan Favorit.
- `dist/players.js` dan `dist/players.css` mengatur pilihan profil, avatar, penyimpanan per pemain, dan cadangan. `node test-players.cjs` menguji perpindahan pemain, dua tab, migrasi, impor, dan kegagalan penyimpanan.
- `dist/app.js`, `dist/interactions.js` dan `dist/playful.js` mengatur permainan, bantuan, suara dan progres.
- `dist/index.html` menentukan urutan modul untuk versi web dan versi satu berkas.

Jalankan semua tes dari direktori proyek, lalu bangun ulang kedua paket offline.

```sh
for test_file in test*.cjs; do node "$test_file" || exit 1; done
python3 scripts/build-offline.py
```

Tes mencakup solusi, keunikan tantangan, tampilan SVG, interaksi, pembukaan level dan kompatibilitas progres. Tes terpisah memeriksa 40 misi klasik.

## Interaksi untuk anak

Panduan Bimo menampilkan tiga langkah bergambar di setiap permainan. Kartu bisa diseret ke rumah, tas, gerbong pola, dan kotak kebun. Potongan puzzle bertukar tempat ketika diseret ke potongan lain. Pada editor kode, seret kartu ke rencana atau ke depan kartu lain untuk menyisipkan; seret kartu yang sudah ada untuk mengubah urutannya. Area tujuan menyala selama kartu dibawa. Pegang kartu dekat tepi atas/bawah layar untuk menggulir saat menyeret.

Ketukan tetap tersedia sebagai alternatif, termasuk untuk anak yang belum nyaman menyeret. Memori dan detektif tetap memakai ketukan. Keyboard: Tab untuk memilih, Enter untuk mengaktifkan tombol, Alt + panah kiri/kanan untuk memindahkan kartu kode, dan Escape untuk membatalkan seretan. Gerakan dekoratif mengikuti preferensi pengurangan gerakan perangkat.

`test-interactions.cjs` memeriksa perpindahan kartu, kotak terkunci, urutan kode termasuk blok Ulang/Jurus, batas 30 kartu, status sibuk, reset, serta alternatif ketukan. Pemeriksaan browser dilakukan untuk seret kartu ke rumah, seret panah ke rencana, ketukan tambahan, dan menjalankan Bimo di layar kecil. Dukungan sentuhan memakai Pointer Events; pengujian perangkat sentuh fisik belum dilakukan.

## Bimo, animasi, dan petunjuk bertahap

Bimo dapat diajak tos, berkedip, dan bereaksi saat anak berpikir atau memindahkan kartu. Animasi pendek menandai kartu yang ditempatkan, kartu memori yang terbuka, langkah robot, bunyi yang dimainkan, serta perayaan selesai. Semua animasi baru menghormati pengaturan reduced motion. Menu “Tunjukkan caranya” memperagakan gerakan ketuk/seret tanpa menunjukkan solusi misi.

Saat jawaban belum pas, bantuan menjelaskan hal yang teramati dari percobaan anak (misalnya titik berlebih, gambar kembar pada kebun, petunjuk detektif yang belum cocok, atau langkah robot yang terhalang), lalu memberi satu pertanyaan. Tombol “Bantu sedikit lagi” membuka pertanyaan berikutnya, sampai tiga tahap; jawaban anak tidak diubah otomatis. Bagian terkait ditandai dengan garis putus-putus. Anak dapat mendengarkan petunjuk atau kembali mencoba.

Variasi tambahan: mode coret pilihan detektif yang dapat dibatalkan, menghitung titik per tas dengan ketukan, mencoba bunyi alat musik tanpa menambah kode, dan memperbesar contoh puzzle. Tes memeriksa bantuan di semua 1.000 misi, tidak adanya perubahan jawaban oleh petunjuk, hitungan per tas, coretan yang dapat dibatalkan, serta bantuan setelah program berhenti. Alur bantuan salah pilih dan bertahap, mencoret, mencoba bunyi, serta memperbesar puzzle diperiksa di browser; tampilan Bimo dan panduan diperiksa pada lebar 390 piksel. Belum dilakukan uji pemahaman langsung bersama anak.

## Suara Bimo

Suara memakai gaya Ceria secara default: kalimat pendek, jeda antar kalimat, tempo lebih hidup, dan variasi nada ringan untuk pertanyaan/seruan. Emoji hias tidak dibacakan; simbol penting seperti bintang, bendera, arah, dan ulang tetap diucapkan. Mulut Bimo bergerak ketika browser mulai membacakan kalimat. Petunjuk tidak lagi memulai dua bacaan berturut-turut yang saling memotong.

Di menu orang tua, bagian “Suara teman bermain” menyediakan pilihan suara Indonesia yang tersedia di perangkat, gaya Ceria/Lembut, contoh suara, dan tombol berhenti. Pilihan disimpan lokal. Suara berhenti ketika dimatikan, pindah aktivitas, atau menutup dialog. Suara berlabel Natural/Neural/Premium/Enhanced diprioritaskan jika tersedia; label ini hanya petunjuk pemilihan, bukan jaminan kualitas. Suara nonlokal mungkin membutuhkan internet.

Ini tetap sintesis suara bawaan browser, bukan rekaman pengisi suara atau layanan TTS baru. Kualitas dan dukungan pengaturan nada berbeda antarperangkat. Tes `test-voice.cjs` memeriksa pemilihan bahasa, preferensi, pemenggalan kalimat, pembersihan simbol, jeda, pembatalan, dan kegagalan suara. UI pengaturan dan kondisi tidak tersedianya suara diperiksa di browser; browser pengujian tidak memiliki suara Indonesia sehingga kualitas audio belum dapat didengarkan di sana.

## Popup saat jawaban belum tepat

Pemeriksaan jawaban yang belum tepat membuka dialog dengan penjelasan, satu pertanyaan pemantik, bantuan lanjutan, tombol dengarkan, dan “Coba lagi”. Jawaban anak tetap tersimpan. Bantuan berikutnya tetap di dalam dialog; tombol coba lagi kembali ke bagian permainan yang perlu diperiksa. Dialog juga bisa ditutup dengan × atau Escape. Pada memori, dua kartu diperlihatkan sekitar satu detik, lalu ditutup tanpa popup; petunjuk tetap muncul di papan. Program kosong, jalur terhalang, dan syarat kartu khusus yang belum dipenuhi memakai popup yang sama. Petunjuk yang diminta sendiri di luar popup tetap tersedia di bawah permainan.

Pengujian mencakup popup setelah pemeriksaan, bantuan lanjutan di dialog, kembali mencoba tanpa reset jawaban, kegagalan memori, program kosong, serta popup setelah program dijalankan. Alur buka–bantuan lanjutan–coba lagi diperiksa langsung di browser.

## Tema dunia yang mengikuti pilihan

Semua 20 dunia memakai palet dan ilustrasi lingkungan sendiri. Safari menampilkan gerbang kebun binatang, pagar, pohon, dan hewan; Laut Ajaib memakai lapisan biru laut, berkas cahaya, gelembung, ikan, dan karang. Dunia lain memiliki lingkungan yang sesuai: lembah purba, peternakan, planet, kota hewan, es kutub, kios buah, jalan kota, hutan, bunga, kota robot, panggung musik, pelangi, istana, dapur, lapangan, studio seni, dan pantai.

Tema mengikuti misi yang dibuka. Beberapa permainan memakai latar khusus agar papan tetap mudah dibaca. Menu utama kembali ke latar taman Bimo. `dist/world-themes.js` menyimpan palet dan ilustrasi SVG lokal. Ilustrasi tetap tersedia offline; tidak memuat gambar eksternal. Latar dekoratif tidak bisa diklik dan tidak dibacakan pembaca layar. Area soal memakai permukaan terang, warna kartu jawaban tetap sama, dan animasi mengikuti pengaturan reduced motion.

Tes memeriksa cakupan 20 dunia, ilustrasi berbeda, pergantian/pembersihan tema, tema pada seluruh 1.000 misi, serta kontras teks putih tombol utama minimal 4,5:1. Tema safari dan laut serta popup pada layar 390 piksel diperiksa di browser.

## Gerakan saat bermain

Potongan puzzle dan kartu perintah bergeser dari posisi sebelumnya. Bimo melangkah antarpetak dengan lengkungan kecil dan pendaratan lembut. Kartu mengikuti titik pegangan saat diseret, sedikit miring mengikuti arah tangan, lalu masuk ke tujuan; kartu yang dilepas di luar sasaran kembali ke asal. Membuka kartu memori tidak mengulang animasi kartu lain.

`dist/motion.js` mengelola transisi visual tanpa menunda perubahan jawaban. Gerakan yang sedang berjalan dibersihkan saat mengganti misi, mengulang permainan, atau mengaktifkan reduced motion. Versi standalone dan ZIP menyertakan modul ini.

## Menu permainan dan jalur level

Menu menampilkan progres tiap permainan. Ketuk hati untuk menandai favorit. Pilih kategori atau gunakan Main acak untuk mencoba salah satu permainan di kategori itu. Setelah mengumpulkan bintang, Lanjut main membuka level berikutnya yang belum selesai di jalur terakhir jika masih ada.

Level dibuka berurutan setelah berhasil; tombol lanjut tetap berada di jenis yang sama. Level selesai bisa diulang tanpa menambah bintang ganda. ID 1.000 misi lama tetap sama dan cadangan versi 3 tetap bisa diimpor. Progres lama yang melompati level tetap tersimpan dan bisa diulang; isi level yang terlewati untuk melanjutkan jalur. `journey.js` mengatur navigasi dan pembukaan level, `lessons.js` berisi permainan baru. Urutan Cerita dan Detektif Kode mendukung seret atau ketuk dua kartu untuk bertukar tempat.

## UI ringkas

Bilah atas menampilkan Bimo, nama dan avatar pemain, total bintangnya, tombol suara, dan menu pendamping. Soal menonjolkan gambar dan instruksi satu baris, dengan cara main serta panduan pendamping dilipat. Sebab Akibat menampilkan satu pertanyaan sekaligus dan langsung memeriksa pilihan; jawaban keliru tetap mempertahankan pertanyaan. Animasi mengambang, pantulan tombol, dan perayaan mengikuti prefers-reduced-motion.

## Variasi tantangan dan UI seluruh permainan

Semua permainan memakai area bermain ringkas, kartu besar, panel putih, tombol timbul, dan bantuan terlipat. Petunjuk detektif serta urutan mesin memakai simbol visual.

Generator memeriksa isi tantangan tanpa memakai ID, nama tema, atau label tingkat sebagai pembeda. Kandidat yang identik dibuat ulang dengan seed deterministik; level tetap sama saat dimainkan ulang. Irama awal memakai tiga bunyi dari empat instrumen, dan posisi awal rute dapat bervariasi. Cerita baru mencakup 30 cerita berbeda, sedangkan Sebab Akibat memakai 15 situasi dengan rangkaian soal bertambah. Nomor misi serta bintang lama tetap dipertahankan; beberapa isi level yang sebelumnya duplikat diperbarui. `node test-variety.cjs` memeriksa keunikan 1.045 tantangan, solusi, kestabilan saat membuka level dalam urutan berbeda, serta isolasi cache.


## Jalan Piknik

Di menu **Koding**, pilih **Jalan Piknik**. Seret potongan jalan dari panel ke tanda tambah di peta. Bisa juga dengan mengetuk potongan dan petaknya. Ketuk jalan di peta untuk memutar, atau seret ke petak lain untuk memindahkan atau menukar posisi. **Hapus** mengembalikan satu potongan ke panel. **Batal** membatalkan perubahan terakhir.

Peta tumbuh dari 3×3 hingga 7×7 petak. Mulai level 21, sambungkan jalan ke apel. Mulai level 31, sambungkan juga ke minuman. Tekan **Jalankan** agar mobil mengambil bekal dan menuju keranjang. Semua ujung jalan harus tersambung. Rute lain yang memenuhi syarat juga diterima, meski ada sisa potongan. Jika mobil berhenti, periksa kotak yang ditandai. Susunan tetap bisa diperbaiki.

| Level | Tantangan baru |
| --- | --- |
| 51–60 | Seret jembatan ke sungai. Putar hingga kedua ujungnya menyentuh daratan. |
| 61–70 | Pasang terowongan pada setiap gunung. Sambungkan kedua pintu ke jalan. |
| 71–80 | Ketuk lampu di peta atau di panel bernomor. Mobil berhenti di lampu merah. Tanda centang berarti boleh lewat. |
| 81–90 | Gabungkan jembatan, terowongan, dan lampu dalam satu perjalanan. |
| 91–100 | Atur hingga empat lampu berantai. Mengetuk lampu 2 juga mengubah lampu 1 dan 3. |

Pemain yang sudah menamatkan 50 level lama bisa langsung melanjutkan ke level 51. `dist/picnic-levels.js` menyimpan 100 peta dan aturan sambungan. `dist/picnic-art.js` menggambar semua potongan dan rintangan. `node test-picnic.cjs` dan `node test-picnic-maps.cjs` memeriksa rute, solusi alternatif, pergerakan mobil, dan kombinasi lampu.

## Piksel Ajaib

Permainan ke-14 memiliki 100 gambar unik, dibagi menjadi lima tingkat berisi 20 gambar. Papan bertambah dari 6×6, 8×8, 10×10, 12×12 hingga 14×14. Mulai dari benda sederhana (apel, payung, balon), lalu hewan dengan ciri khas, hingga dinosaurus, kendaraan, dan pemandangan. Jumlah warna bervariasi sesuai objek, dengan palet lebih kaya di tingkat akhir. ID 15 gambar awal dipertahankan agar bintang lama tetap tersimpan.

Pilih warna lalu ketuk atau usap papan untuk meniru contoh. Nomor warna membantu membedakan warna; latar berpola kotak berarti kosong. Penghapus mengosongkan kotak, Urungkan membatalkan satu sapuan, dan Ulang membersihkan papan. Petunjuk mengarahkan ke baris/kotak yang perlu dibandingkan, tanpa mengecat jawaban. Level berikutnya terbuka sesudah berhasil. ID 0–1044 dan progres lama tetap berlaku; gambar piksel memakai ID 1045–1144.

`dist/pixel-data.js` menyimpan 100 gambar; `dist/pixel.js` mengatur misi dan interaksi. `node test-pixel.cjs` memeriksa keunikan siluet, ukuran papan, jumlah warna, dan solusi. `node test-interactions.cjs` juga memeriksa penghapus, urungkan, reset, petunjuk, pembukaan level, dan bintang tanpa duplikasi. Uji browser mencakup sapuan, urungkan, dan penyelesaian level.
