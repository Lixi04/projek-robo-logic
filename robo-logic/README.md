# ROBO-LOGIC: Misi Berpikir Komputasional

Media pembelajaran interaktif berbasis game (gamifikasi) untuk materi **Berpikir Komputasional** dan **kemampuan pemecahan masalah** siswa kelas X. Dibuat dengan HTML, CSS, dan JavaScript murni (tanpa instalasi).

## Cara menjalankan
1. Ekstrak folder `robo-logic`.
2. Buka folder di **VS Code**, klik kanan `index.html`, lalu pilih **Open with Live Server**.
   (Bisa juga klik dua kali `index.html` agar terbuka di Chrome.)
3. Untuk dibagikan ke siswa: unggah folder ke **GitHub Pages / Netlify**, lalu bagikan link-nya.

## Struktur folder
```
robo-logic/
├── index.html          Splash + login (nama, kelas, absen)
├── menu.html           Menu utama
├── peta.html           Peta kota (pilih sektor) + cerita pembuka
├── sektor.html         Halaman misi (isinya dimuat sesuai ?id=1..5)
├── garasi.html         Ganti skin robot (terbuka berdasarkan XP)
├── leaderboard.html    Peringkat XP
├── profil.html         Statistik, badge, bintang, ekspor data CSV
├── petunjuk.html       Cara bermain
├── tentang.html        Identitas pengembang, CP/TP
├── css/
│   ├── style.css       Tema robot modern (warna, font, komponen)
│   └── animasi.css     Animasi (mengambang, getar, kedip, dll.)
├── js/
│   ├── storage.js      Simpan/ambil data (localStorage)
│   ├── robot.js        Karakter BIT-X (SVG) + daftar skin
│   ├── game.js         XP, badge, unlock sektor, riwayat, ekspor CSV
│   ├── audio.js        Efek suara (Web Audio API)
│   ├── ui.js           HUD, modal, toast
│   ├── data-soal.js    BANK SOAL & MATERI 5 sektor (edit di sini)
│   ├── sektor-engine.js  Alur misi: briefing → materi → Polya 1–4 → hasil
│   ├── sektor1-dekomposisi.js  Mekanik urutkan & kelompok
│   ├── sektor2-pola.js         Mekanik pola
│   ├── sektor3-abstraksi.js    Mekanik pilih informasi penting
│   ├── sektor4-algoritma.js    Mekanik grid + blok perintah (MAJU/KIRI/KANAN/ULANGI)
│   ├── sektor5-boss.js         Bar kekuatan VIRUS-Z (boss)
│   └── halaman/        Skrip khusus tiap halaman
└── assets/             Tempat gambar/suara tambahan (opsional)
```

## Mengubah soal
Semua soal ada di `js/data-soal.js`. Setiap soal punya 4 tahap Polya:
`pahami` → `rencana` → `laksanakan` → `periksa`.
Jenis mekanik `laksanakan`: `urutkan`, `kelompok`, `pola`, `pilihpenting`, `grid`.

## Data penelitian
Setiap jawaban dicatat (sektor, soal, tahap Polya, benar/salah, jumlah percobaan, waktu).
Buka **Profil → Ekspor Semua Pemain (Guru)** untuk mengunduh CSV.
Catatan: data tersimpan di perangkat/browser masing-masing. Untuk mengumpulkan data
seluruh kelas secara online, tahap berikutnya bisa menghubungkan ke Firebase.
