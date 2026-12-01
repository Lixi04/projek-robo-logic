/* =========================================================
   data-soal.js — Bank soal & materi 5 sektor
   ---------------------------------------------------------
   Setiap soal mengikuti 4 tahap pemecahan masalah Polya:
     1. pahami      → memahami masalah (pilihan ganda)
     2. rencana     → merencanakan strategi (pilihan ganda)
     3. laksanakan  → melaksanakan solusi (mekanik interaktif)
     4. periksa     → memeriksa kembali (penjelasan + refleksi)
   Jenis mekanik "laksanakan":
     urutkan | kelompok | pola | pilihpenting | grid
   Silakan ubah/menambah soal di file ini tanpa menyentuh kode lain.
   ========================================================= */
const SEKTOR = [
  /* ===================== SEKTOR 1 ===================== */
  {
    id: 1,
    nama: 'Pabrik Perakitan',
    pilar: 'Dekomposisi',
    ikon: '🏭',
    briefing: 'Jalur perakitan di Pabrik Neo-Bumigora macet total! Semua mesin menunggu perintah. Tugasmu: pecah setiap pekerjaan besar menjadi langkah-langkah kecil agar pabrik bisa berjalan lagi.',
    materi: [
      {
        judul: 'Apa itu Dekomposisi?',
        isi: 'Dekomposisi adalah kemampuan <b>memecah masalah besar dan rumit menjadi bagian-bagian kecil</b> yang lebih mudah dipahami dan diselesaikan.',
        contoh: '🤖 Masalah besar: "Merakit robot"<br>➜ Dipecah menjadi: rangka badan, kaki & roda, lengan, kepala & sensor, baterai, lalu uji coba.'
      },
      {
        judul: 'Mengapa Dekomposisi Penting?',
        isi: '<ul><li>Masalah terasa lebih ringan karena dikerjakan sedikit demi sedikit.</li><li>Setiap bagian bisa dikerjakan oleh orang/tim yang berbeda.</li><li>Kesalahan lebih mudah ditemukan pada bagian yang kecil.</li></ul>',
        contoh: '💡 Programmer membuat aplikasi besar dengan memecahnya menjadi fitur-fitur: login, menu, profil, dan pengaturan.'
      }
    ],
    soal: [
      {
        judul: 'Merakit Ulang BIT-X',
        cerita: 'Mesin perakitan rusak dan BIT-X versi baru harus dirakit secara manual. Kepingan langkah perakitannya tercampur aduk!',
        pahami: { tanya: 'Apa masalah utama yang harus kamu selesaikan?', opsi: ['Merakit robot BIT-X sampai bisa menyala', 'Mengecat ulang robot BIT-X', 'Menghitung jumlah baut di pabrik', 'Mematikan seluruh mesin pabrik'], benar: 0 },
        rencana: { tanya: 'Strategi apa yang paling tepat?', opsi: ['Langsung menekan tombol POWER', 'Memecah perakitan menjadi langkah-langkah kecil, lalu mengurutkannya', 'Memasang komponen secara acak', 'Menunggu teknisi lain datang'], benar: 1 },
        laksanakan: {
          tipe: 'urutkan',
          instruksi: 'Susun langkah perakitan BIT-X dengan urutan yang benar.',
          langkah: ['Siapkan rangka badan robot', 'Pasang kaki, lengan, dan kepala pada rangka', 'Hubungkan kabel sensor ke prosesor', 'Masukkan baterai ke dalam badan', 'Tutup panel pelindung', 'Tekan tombol POWER']
        },
        petunjuk: 'Mulailah dari rangka. Demi keamanan, baterai dipasang setelah semua kabel terhubung, dan robot dinyalakan paling akhir.',
        periksa: 'Tepat! Masalah besar "merakit robot" berhasil kamu pecah menjadi 6 langkah kecil yang logis. Inilah inti dekomposisi.'
      },
      {
        judul: 'Robot Penyiram Tanaman',
        cerita: 'Taman atap pabrik butuh robot penyiram otomatis. Tim teknisi bingung harus mulai dari mana karena tugasnya banyak sekali.',
        pahami: { tanya: 'Apa yang diminta pada misi ini?', opsi: ['Menyiram semua tanaman secara manual', 'Membagi tugas-tugas robot penyiram ke dalam sub-masalah yang tepat', 'Membeli robot penyiram baru', 'Menghitung jumlah tanaman di taman'], benar: 1 },
        rencana: { tanya: 'Bagaimana cara terbaik memecah tugas tersebut?', opsi: ['Kerjakan semua tugas sekaligus', 'Abaikan tugas yang sulit', 'Kelompokkan setiap tugas berdasarkan fungsinya', 'Urutkan tugas berdasarkan abjad'], benar: 2 },
        laksanakan: {
          tipe: 'kelompok',
          instruksi: 'Ketuk sebuah tugas, lalu ketuk kotak sub-masalah yang sesuai.',
          kategori: ['🔍 Mendeteksi (Sensor)', '⚙️ Bergerak (Aktuator)', '🔋 Daya (Energi)'],
          item: [
            { t: 'Mengukur kelembapan tanah', k: 0 },
            { t: 'Mendeteksi intensitas cahaya matahari', k: 0 },
            { t: 'Memutar roda menuju pot tanaman', k: 1 },
            { t: 'Membuka katup air', k: 1 },
            { t: 'Mengisi ulang baterai di dok', k: 2 },
            { t: 'Masuk mode hemat energi saat malam', k: 2 }
          ]
        },
        petunjuk: 'Tanyakan pada setiap tugas: apakah tugas ini "mengindra/mengukur", "menggerakkan sesuatu", atau "mengatur tenaga"?',
        periksa: 'Hebat! Dengan memecah tugas menjadi sub-masalah Sensor, Aktuator, dan Daya, setiap bagian bisa dirancang secara terpisah.'
      },
      {
        judul: 'Robot Dapur',
        cerita: 'Kantin pabrik memakai robot dapur untuk membuat roti bakar selai bagi para teknisi. Program langkahnya terhapus!',
        pahami: { tanya: 'Apa hasil akhir yang harus dicapai robot dapur?', opsi: ['Roti bakar dengan selai yang siap disajikan', 'Mesin pemanggang yang bersih', 'Daftar belanja bahan makanan', 'Roti tawar yang belum dipanggang'], benar: 0 },
        rencana: { tanya: 'Apa yang perlu dilakukan pertama kali sebelum menyusun program?', opsi: ['Menebak langkah terakhir saja', 'Mengidentifikasi semua langkah kecil pembuatan roti bakar', 'Menyalakan pemanggang selama satu jam', 'Mengganti robot dapur'], benar: 1 },
        laksanakan: {
          tipe: 'urutkan',
          instruksi: 'Susun langkah robot dapur membuat roti bakar selai.',
          langkah: ['Ambil dua lembar roti', 'Masukkan roti ke pemanggang', 'Atur waktu pemanggang 2 menit', 'Tunggu sampai roti matang', 'Keluarkan roti dari pemanggang', 'Oleskan selai di atas roti']
        },
        petunjuk: 'Pikirkan seperti saat kamu sendiri membuat roti bakar: siapkan bahan → panggang → selesaikan.',
        periksa: 'Benar! Setiap langkah kecil yang jelas membuat robot dapat bekerja tanpa kebingungan.'
      }
    ]
  },

  /* ===================== SEKTOR 2 ===================== */
  {
    id: 2,
    nama: 'Ruang Sensor',
    pilar: 'Pengenalan Pola',
    ikon: '📡',
    briefing: 'Sensor kota mengirim sinyal acak dan sistem keamanan terkunci. Temukan pola tersembunyi di balik setiap sinyal untuk membuka kembali Ruang Sensor!',
    materi: [
      {
        judul: 'Apa itu Pengenalan Pola?',
        isi: 'Pengenalan pola adalah kemampuan <b>menemukan kesamaan atau keteraturan yang berulang</b> dalam suatu masalah. Dengan pola, kita bisa memprediksi apa yang terjadi selanjutnya.',
        contoh: '🔴 🔵 🔴 🔵 🔴 ❓<br>Polanya: merah–biru berulang, maka berikutnya adalah 🔵.'
      },
      {
        judul: 'Jenis-jenis Pola',
        isi: '<ul><li><b>Pola berulang</b>: elemen yang sama muncul kembali (A, B, A, B…)</li><li><b>Pola bertambah</b>: nilai naik dengan aturan tertentu (2, 4, 6, 8…)</li><li><b>Pola berlipat</b>: nilai dikali angka yang sama (1, 2, 4, 8…)</li></ul>',
        contoh: '💡 Aplikasi musik mengenali pola lagu yang sering kamu putar untuk merekomendasikan lagu baru.'
      }
    ],
    soal: [
      {
        judul: 'Sinyal Lampu Darurat',
        cerita: 'Lampu darurat Ruang Sensor menyala bergantian. Kunci pintu akan terbuka jika kamu tahu warna lampu berikutnya.',
        pahami: { tanya: 'Apa yang harus kamu tentukan?', opsi: ['Jumlah seluruh lampu', 'Warna lampu yang menyala berikutnya', 'Lampu yang paling terang', 'Harga lampu darurat'], benar: 1 },
        rencana: { tanya: 'Cara apa yang paling tepat?', opsi: ['Memilih warna favorit', 'Mencari urutan warna yang berulang', 'Menghitung jumlah huruf nama warna', 'Memilih warna secara acak'], benar: 1 },
        laksanakan: { tipe: 'pola', instruksi: 'Pilih warna lampu yang tepat untuk mengisi tanda tanya.', deret: ['🔴', '🟢', '🔵', '🔴', '🟢', '🔵', '🔴', '🟢'], opsi: ['🔴', '🟢', '🔵', '🟡'], benar: '🔵', debug: 'Coba kelompokkan setiap 3 lampu. Apa urutan warna di setiap kelompok?' },
        petunjuk: 'Polanya terdiri dari 3 warna yang terus berulang dengan urutan sama.',
        periksa: 'Tepat! Polanya adalah merah–hijau–biru yang berulang, sehingga setelah hijau pasti biru.'
      },
      {
        judul: 'Lonjakan Energi',
        cerita: 'Generator kota menghasilkan energi yang terus meningkat. Kamu harus memprediksi lonjakan berikutnya agar kabel tidak terbakar.',
        pahami: { tanya: 'Informasi apa yang diberikan pada soal?', opsi: ['Deret angka energi generator', 'Jumlah kabel di kota', 'Warna generator', 'Lokasi generator'], benar: 0 },
        rencana: { tanya: 'Langkah apa yang perlu dilakukan?', opsi: ['Menjumlahkan semua angka', 'Membandingkan setiap angka dengan angka sebelumnya untuk menemukan aturannya', 'Memilih angka terbesar', 'Mengurutkan angka dari besar ke kecil'], benar: 1 },
        laksanakan: { tipe: 'pola', instruksi: 'Berapa energi pada lonjakan berikutnya?', deret: ['2', '4', '8', '16'], opsi: ['18', '24', '32', '20'], benar: '32', debug: 'Bandingkan 2→4, 4→8, 8→16. Apakah ditambah angka yang sama, atau dikali angka yang sama?' },
        petunjuk: 'Setiap angka diperoleh dari angka sebelumnya dikali dengan bilangan yang sama.',
        periksa: 'Benar! Setiap lonjakan dikali 2 (pola berlipat), jadi 16 × 2 = 32.'
      },
      {
        judul: 'Frekuensi Radar',
        cerita: 'Radar menangkap frekuensi misterius. Para insinyur curiga polanya tidak sesederhana penambahan biasa.',
        pahami: { tanya: 'Apa tujuan dari misi ini?', opsi: ['Mematikan radar', 'Menebak frekuensi berikutnya berdasarkan pola', 'Menghitung rata-rata frekuensi', 'Mengganti radar baru'], benar: 1 },
        rencana: { tanya: 'Strategi yang tepat untuk pola yang tidak biasa adalah…', opsi: ['Melihat selisih antar-angka, lalu mencari pola dari selisih tersebut', 'Menyerah dan memilih acak', 'Hanya melihat angka pertama', 'Mengalikan semua angka'], benar: 0 },
        laksanakan: { tipe: 'pola', instruksi: 'Tentukan frekuensi berikutnya.', deret: ['1', '3', '6', '10', '15'], opsi: ['20', '21', '25', '30'], benar: '21', debug: 'Hitung selisihnya: 3−1, 6−3, 10−6, 15−10. Apa yang terjadi pada selisih tersebut?' },
        petunjuk: 'Selisihnya adalah 2, 3, 4, 5, … Selisih berikutnya berapa?',
        periksa: 'Luar biasa! Selisihnya bertambah 1 setiap langkah (2, 3, 4, 5, 6), sehingga 15 + 6 = 21.'
      }
    ]
  },

  /* ===================== SEKTOR 3 ===================== */
  {
    id: 3,
    nama: 'Pusat Data',
    pilar: 'Abstraksi',
    ikon: '🗄️',
    briefing: 'Pusat Data dibanjiri informasi sampah dan prosesor kota kelebihan beban! Pilih hanya informasi penting agar setiap robot bisa bekerja dengan cepat.',
    materi: [
      {
        judul: 'Apa itu Abstraksi?',
        isi: 'Abstraksi adalah kemampuan <b>memilih informasi yang penting dan mengabaikan detail yang tidak diperlukan</b> untuk menyelesaikan masalah.',
        contoh: '🗺️ Peta jalur kereta tidak menggambar setiap pohon dan rumah. Peta hanya menampilkan stasiun dan jalurnya, karena itulah yang penting bagi penumpang.'
      },
      {
        judul: 'Cara Melakukan Abstraksi',
        isi: '<ol><li>Pahami dulu <b>tujuan</b> masalahnya.</li><li>Tanyakan pada setiap informasi: "Apakah ini membantu mencapai tujuan?"</li><li>Simpan yang penting, buang yang tidak relevan.</li></ol>',
        contoh: '💡 Saat memesan ojek online, aplikasi hanya butuh titik jemput dan tujuan, bukan warna bajumu.'
      }
    ],
    soal: [
      {
        judul: 'Robot Kurir Paket',
        cerita: 'Robot kurir harus mengantar paket ke Ruang 12 di lantai 3 sebelum pukul 10.00. Namun memorinya penuh oleh data yang tidak perlu.',
        pahami: { tanya: 'Apa tujuan robot kurir?', opsi: ['Mengantar paket ke tujuan tepat waktu', 'Mengganti warna kardus paket', 'Menghitung jumlah kurir', 'Membeli paket baru'], benar: 0 },
        rencana: { tanya: 'Bagaimana cara memilih data?', opsi: ['Simpan semua data agar aman', 'Pilih data yang membantu robot sampai ke tujuan tepat waktu', 'Hapus semua data', 'Pilih data yang paling panjang'], benar: 1 },
        laksanakan: {
          tipe: 'pilihpenting',
          instruksi: 'Pilih SEMUA informasi yang benar-benar dibutuhkan robot kurir.',
          kartu: [
            { teks: 'Tujuan: Ruang 12', penting: true },
            { teks: 'Ruangan berada di lantai 3', penting: true },
            { teks: 'Batas waktu pengantaran: 10.00', penting: true },
            { teks: 'Warna kardus paket: biru', penting: false },
            { teks: 'Paket dibeli pada hari Senin', penting: false },
            { teks: 'Nama kurir sebelumnya: Rudi', penting: false }
          ]
        },
        petunjuk: 'Robot hanya perlu tahu KE MANA dan KAPAN paket harus sampai.',
        periksa: 'Tepat! Robot hanya butuh tujuan, lantai, dan batas waktu. Detail lain tidak memengaruhi pengantaran.'
      },
      {
        judul: 'Robot Penyortir Sampah',
        cerita: 'Robot penyortir harus memisahkan sampah organik dan anorganik di tempat daur ulang kota.',
        pahami: { tanya: 'Apa yang harus diputuskan robot penyortir?', opsi: ['Harga setiap sampah', 'Apakah sampah termasuk organik atau anorganik', 'Siapa yang membuang sampah', 'Berapa berat tong sampah'], benar: 1 },
        rencana: { tanya: 'Informasi seperti apa yang perlu dipilih?', opsi: ['Informasi yang berkaitan dengan sifat bahan sampah', 'Informasi tentang merek produk', 'Informasi tentang waktu pembuangan', 'Semua informasi tanpa kecuali'], benar: 0 },
        laksanakan: {
          tipe: 'pilihpenting',
          instruksi: 'Pilih informasi yang dibutuhkan untuk menentukan jenis sampah.',
          kartu: [
            { teks: 'Jenis bahan sampah (sisa makanan, plastik, kaca…)', penting: true },
            { teks: 'Dapat terurai secara alami atau tidak', penting: true },
            { teks: 'Merek kemasan produk', penting: false },
            { teks: 'Jam sampah dibuang', penting: false },
            { teks: 'Warna tong sampah di rumah warga', penting: false },
            { teks: 'Harga produk sebelum dibuang', penting: false }
          ]
        },
        petunjuk: 'Organik vs anorganik ditentukan oleh BAHAN-nya, bukan oleh merek atau harganya.',
        periksa: 'Benar! Jenis bahan dan kemampuan terurai adalah inti penentuan organik/anorganik.'
      },
      {
        judul: 'Rute ke Stasiun Pengisian',
        cerita: 'Baterai BIT-X tinggal 15%. Sistem navigasi harus menghitung rute tercepat menuju stasiun pengisian terdekat.',
        pahami: { tanya: 'Apa yang harus dihitung sistem navigasi?', opsi: ['Rute tercepat menuju stasiun pengisian', 'Jumlah stasiun pengisian di negara lain', 'Warna stasiun pengisian', 'Harga listrik per bulan'], benar: 0 },
        rencana: { tanya: 'Data apa yang perlu diperhatikan?', opsi: ['Data yang memengaruhi panjang dan kelancaran rute', 'Data cuaca tahun lalu', 'Data penampilan robot', 'Semua data yang tersedia'], benar: 0 },
        laksanakan: {
          tipe: 'pilihpenting',
          instruksi: 'Pilih data yang diperlukan untuk menghitung rute tercepat.',
          kartu: [
            { teks: 'Posisi BIT-X saat ini', penting: true },
            { teks: 'Lokasi stasiun pengisian', penting: true },
            { teks: 'Jarak setiap jalur', penting: true },
            { teks: 'Jalur yang sedang ditutup/rusak', penting: true },
            { teks: 'Cuaca kemarin pagi', penting: false },
            { teks: 'Warna cat BIT-X', penting: false },
            { teks: 'Jumlah robot di pabrik kota lain', penting: false }
          ]
        },
        petunjuk: 'Untuk rute tercepat, kamu perlu titik awal, titik tujuan, jarak, dan hambatan di jalan.',
        periksa: 'Sempurna! Posisi awal, tujuan, jarak, dan jalur tertutup adalah abstraksi yang tepat untuk masalah rute.'
      }
    ]
  },

  /* ===================== SEKTOR 4 ===================== */
  {
    id: 4,
    nama: 'Jalur Navigasi',
    pilar: 'Algoritma',
    ikon: '🧭',
    briefing: 'Sistem GPS kota mati! BIT-X harus diprogram secara manual untuk mencapai stasiun pengisian ⚡. Susun algoritma yang tepat dan jangan sampai menabrak dinding!',
    materi: [
      {
        judul: 'Apa itu Algoritma?',
        isi: 'Algoritma adalah <b>langkah-langkah yang logis, jelas, dan berurutan</b> untuk menyelesaikan suatu masalah. Komputer dan robot hanya bisa bekerja jika diberi algoritma yang tepat.',
        contoh: '🤖 Perintah BIT-X:<br><b>MAJU</b> → bergerak 1 kotak ke arah hadap<br><b>KIRI / KANAN</b> → berputar 90° di tempat (tidak berpindah kotak)'
      },
      {
        judul: 'Perulangan (Looping)',
        isi: 'Jika ada perintah yang sama dilakukan berkali-kali, gunakan <b>ULANGI</b> agar algoritma lebih singkat dan efisien.',
        contoh: 'Tanpa perulangan: MAJU, MAJU, MAJU, MAJU<br>Dengan perulangan: <b>ULANGI 4×</b> [ MAJU ] <b>AKHIR ULANGI</b>'
      }
    ],
    soal: [
      {
        judul: 'Langkah Pertama',
        cerita: 'BIT-X berada di pojok kiri bawah dan menghadap ke kanan. Stasiun pengisian ada di baris yang sama.',
        pahami: { tanya: 'Ke mana BIT-X harus pergi?', opsi: ['Ke stasiun pengisian ⚡', 'Ke pojok kanan atas', 'Tetap diam di tempat', 'Ke dinding terdekat'], benar: 0 },
        rencana: { tanya: 'Karena BIT-X sudah menghadap ke arah stasiun, apa yang perlu dilakukan?', opsi: ['Berputar ke kiri dulu', 'Maju beberapa kotak sampai tiba di stasiun', 'Berputar dua kali', 'Mundur'], benar: 1 },
        laksanakan: { tipe: 'grid', instruksi: 'Susun program agar BIT-X sampai di ⚡.', ukuran: 5, start: { x: 0, y: 4, arah: 1 }, finish: { x: 3, y: 4 }, dinding: [], maksPerintah: 5, tersedia: ['maju', 'kiri', 'kanan'] },
        petunjuk: 'Hitung jumlah kotak dari BIT-X ke ⚡. Itulah jumlah perintah MAJU yang dibutuhkan.',
        periksa: 'Mantap! Algoritma sederhana: MAJU sebanyak 3 kali.'
      },
      {
        judul: 'Belok di Tikungan',
        cerita: 'Ada dinding laser yang menghalangi jalan pintas. BIT-X menghadap ke atas dan harus mencari jalan memutar.',
        pahami: { tanya: 'Apa hambatan pada misi ini?', opsi: ['Baterai BIT-X habis', 'Dinding laser yang menghalangi jalan', 'Stasiun pengisian rusak', 'Tidak ada hambatan'], benar: 1 },
        rencana: { tanya: 'Rencana yang paling tepat adalah…', opsi: ['Menerobos dinding laser', 'Naik dulu melewati celah dinding, lalu belok kanan menuju ⚡', 'Belok kiri lalu maju terus', 'Menunggu dinding hilang'], benar: 1 },
        laksanakan: { tipe: 'grid', instruksi: 'Bawa BIT-X ke ⚡ tanpa menabrak dinding.', ukuran: 5, start: { x: 0, y: 4, arah: 0 }, finish: { x: 3, y: 1 }, dinding: [[1, 2], [2, 2], [3, 2], [4, 2]], maksPerintah: 8, tersedia: ['maju', 'kiri', 'kanan'] },
        petunjuk: 'Naik 3 kotak di kolom paling kiri, belok KANAN, lalu maju 3 kotak.',
        periksa: 'Hebat! Kamu menggabungkan gerakan maju dan belok menjadi algoritma yang berurutan.'
      },
      {
        judul: 'Tangga Efisien',
        cerita: 'Memori BIT-X hampir penuh! Program yang dibuat harus sangat singkat, paling banyak 7 perintah. Gunakan perulangan!',
        pahami: { tanya: 'Batasan khusus apa yang ada pada misi ini?', opsi: ['BIT-X tidak boleh belok', 'Program maksimal hanya 7 perintah', 'BIT-X harus mundur', 'Tidak ada batasan'], benar: 1 },
        rencana: { tanya: 'Bagaimana agar program tetap singkat?', opsi: ['Menulis MAJU satu per satu', 'Mencari gerakan yang berulang, lalu memakai ULANGI', 'Menghapus perintah belok', 'Menambah perintah sebanyak mungkin'], benar: 1 },
        laksanakan: { tipe: 'grid', instruksi: 'Capai ⚡ dengan paling banyak 7 perintah. Petunjuk: gunakan blok ULANGI.', ukuran: 5, start: { x: 0, y: 4, arah: 0 }, finish: { x: 4, y: 0 }, dinding: [[1, 4], [2, 4], [3, 4], [4, 4], [2, 3], [3, 3], [4, 3], [3, 2], [4, 2], [4, 1]], maksPerintah: 7, tersedia: ['maju', 'kiri', 'kanan', 'ulang'] },
        petunjuk: 'Satu anak tangga = MAJU, KANAN, MAJU, KIRI. Ada 4 anak tangga, jadi masukkan gerakan itu ke dalam ULANGI 4×. (Cara lain: naik lurus dulu dengan ULANGI, lalu belok kanan.)',
        periksa: 'Luar biasa! Dengan perulangan, program 16 langkah bisa dipersingkat menjadi hanya 6 blok. Itulah algoritma yang efisien.'
      }
    ]
  },

  /* ===================== SEKTOR 5 (BOSS) ===================== */
  {
    id: 5,
    nama: 'Core AI',
    pilar: 'Gabungan 4 Pilar',
    ikon: '🧬',
    boss: true,
    briefing: 'Inilah sumber kekacauan: VIRUS-Z menguasai Core AI kota! Untuk menghancurkannya, kamu harus memakai SEMUA kemampuan berpikir komputasional: dekomposisi, pola, abstraksi, dan algoritma. Setiap tahap yang berhasil akan melemahkan virus.',
    materi: [
      {
        judul: 'Menggabungkan 4 Pilar',
        isi: 'Masalah nyata biasanya membutuhkan semua pilar berpikir komputasional sekaligus:<ul><li><b>Dekomposisi</b>: pecah masalah besar</li><li><b>Pengenalan pola</b>: temukan keteraturan</li><li><b>Abstraksi</b>: fokus pada yang penting</li><li><b>Algoritma</b>: susun langkah penyelesaian</li></ul>',
        contoh: '🧬 Misi: Reboot Core AI → pecah proses reboot → pecahkan pola kode akses → saring data gerbang → navigasi ke inti AI.'
      }
    ],
    soal: [
      {
        judul: 'Tahap 1 · Rencana Reboot',
        pilar: 'Dekomposisi',
        cerita: 'VIRUS-Z membuat Core AI kacau. Core AI harus di-reboot, tetapi prosesnya panjang dan berbahaya jika urutannya salah.',
        pahami: { tanya: 'Apa tujuan tahap ini?', opsi: ['Menyusun langkah reboot Core AI dengan benar', 'Mematikan listrik seluruh kota', 'Membuat virus baru', 'Menghapus semua data kota'], benar: 0 },
        rencana: { tanya: 'Apa yang harus diperhatikan saat menyusun langkah?', opsi: ['Data penting harus diselamatkan dulu sebelum sistem dibersihkan', 'Langsung menyalakan ulang tanpa persiapan', 'Langkah apa saja asalkan cepat', 'Menghapus data dulu baru membuat cadangan'], benar: 0 },
        laksanakan: { tipe: 'urutkan', instruksi: 'Susun langkah reboot Core AI.', langkah: ['Simpan cadangan (backup) data penting', 'Matikan modul AI satu per satu', 'Pindai seluruh sistem untuk menemukan virus', 'Hapus file yang terinfeksi', 'Instal ulang modul AI', 'Nyalakan ulang Core AI'] },
        petunjuk: 'Backup selalu nomor satu. Virus harus ditemukan (dipindai) sebelum dihapus.',
        periksa: 'Rencana reboot tersusun! Pertahanan VIRUS-Z mulai melemah.'
      },
      {
        judul: 'Tahap 2 · Kode Akses',
        pilar: 'Pengenalan Pola',
        cerita: 'Pintu ruang Core AI dikunci dengan kode akses berpola. Salah memasukkan kode akan membuat virus semakin kuat.',
        pahami: { tanya: 'Apa yang harus ditemukan?', opsi: ['Kode akses berikutnya dalam deret', 'Nama pembuat virus', 'Jumlah pintu di gedung', 'Kode warna pintu'], benar: 0 },
        rencana: { tanya: 'Bagaimana cara memecahkan kode yang terdiri dari huruf dan angka?', opsi: ['Perhatikan pola huruf dan pola angka secara terpisah', 'Tebak secara acak', 'Hanya lihat angkanya', 'Hanya lihat hurufnya'], benar: 0 },
        laksanakan: { tipe: 'pola', instruksi: 'Pilih kode akses berikutnya.', deret: ['A1', 'B2', 'C3', 'D4'], opsi: ['E5', 'F6', 'E4', 'D5'], benar: 'E5', debug: 'Huruf berjalan A, B, C, D, … dan angka berjalan 1, 2, 3, 4, … Apa berikutnya untuk keduanya?' },
        petunjuk: 'Huruf mengikuti urutan abjad, angka bertambah 1.',
        periksa: 'Kode diterima! Pintu Core AI terbuka. Virus kehilangan setengah kekuatannya.'
      },
      {
        judul: 'Tahap 3 · Gerbang Keamanan',
        pilar: 'Abstraksi',
        cerita: 'Gerbang terakhir menampilkan banyak data. VIRUS-Z menyisipkan informasi palsu untuk mengalihkan perhatianmu.',
        pahami: { tanya: 'Apa yang harus dilakukan pada tahap ini?', opsi: ['Memilih informasi yang benar-benar diperlukan untuk membuka gerbang', 'Membaca semua data satu per satu tanpa memilih', 'Menghapus gerbang', 'Mengabaikan semua data'], benar: 0 },
        rencana: { tanya: 'Informasi yang dipilih sebaiknya…', opsi: ['Berhubungan langsung dengan syarat membuka gerbang', 'Yang paling menarik', 'Yang paling panjang', 'Yang berisi angka saja'], benar: 0 },
        laksanakan: {
          tipe: 'pilihpenting',
          instruksi: 'Pilih informasi yang dibutuhkan untuk membuka gerbang keamanan.',
          kartu: [
            { teks: 'Kode akses gerbang: E5', penting: true },
            { teks: 'Gerbang hanya terbuka untuk robot level 5', penting: true },
            { teks: 'Gerbang terkunci lagi setelah 60 detik', penting: true },
            { teks: 'Gerbang dicat warna perak', penting: false },
            { teks: 'Gedung dibangun tahun 2050', penting: false },
            { teks: 'Lampu koridor berkedip-kedip', penting: false }
          ]
        },
        petunjuk: 'Syarat membuka gerbang: kode yang benar, siapa yang boleh masuk, dan berapa lama waktunya.',
        periksa: 'Gerbang terbuka! Inti AI sudah terlihat. VIRUS-Z hampir kalah!'
      },
      {
        judul: 'Tahap 4 · Menuju Inti AI',
        pilar: 'Algoritma',
        cerita: 'Langkah terakhir! Bawa BIT-X ke inti AI ⚡ untuk menyuntikkan antivirus. Jalurnya berliku. Rencanakan dengan teliti!',
        pahami: { tanya: 'Apa tujuan akhir BIT-X?', opsi: ['Mencapai inti AI ⚡ tanpa menabrak dinding', 'Menabrak semua dinding', 'Kembali ke pabrik', 'Berputar di tempat'], benar: 0 },
        rencana: { tanya: 'Strategi terbaik untuk jalur berliku adalah…', opsi: ['Pecah jalur menjadi beberapa bagian lurus, lalu susun perintah tiap bagian', 'Maju terus tanpa belok', 'Belok secara acak', 'Mencoba semua kemungkinan tanpa rencana'], benar: 0 },
        laksanakan: { tipe: 'grid', instruksi: 'Bawa BIT-X ke inti AI ⚡ (maksimal 14 perintah).', ukuran: 5, start: { x: 0, y: 4, arah: 0 }, finish: { x: 4, y: 4 }, dinding: [[1, 4], [1, 3], [1, 2], [3, 1], [3, 2], [3, 3], [3, 0]], maksPerintah: 14, tersedia: ['maju', 'kiri', 'kanan', 'ulang'] },
        petunjuk: 'Naik 3 kotak → belok KANAN → maju 2 kotak → belok KANAN → maju 3 kotak → belok KIRI → maju 2 kotak.',
        periksa: 'ANTIVIRUS TERSUNTIK! VIRUS-Z hancur dan Neo-Bumigora kembali hidup!'
      }
    ]
  }
];

/* Cerita pembuka (ditampilkan pertama kali membuka peta) */
const CERITA_PEMBUKA = [
  'Halo, Engineer! Aku BIT-X, robot asisten kota Neo-Bumigora. Senang akhirnya bertemu denganmu!',
  'Tahun 2077, seluruh kota dikendalikan oleh Core AI. Tapi tadi malam, VIRUS-Z menyerang dan membuat semua sistem kacau.',
  'Pabrik berhenti, sensor rusak, data menumpuk, dan GPS mati. Kota ini lumpuh!',
  'Aku tidak bisa memperbaikinya sendirian. Aku butuh otak seorang Engineer yang mampu BERPIKIR KOMPUTASIONAL.',
  'Kita akan memperbaiki 4 sektor kota satu per satu, lalu menyerang VIRUS-Z di Core AI. Siap? Ayo mulai misi!'
];
