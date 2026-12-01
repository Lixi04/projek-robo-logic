/* =========================================================
   game.js — Sistem inti: pemain, XP, badge, unlock sektor, riwayat
   ========================================================= */
const BADGES = {
  1: { id: 'decomposer',  nama: 'Decomposer',          ikon: '🧩', desk: 'Menyelesaikan Sektor Pabrik Perakitan (Dekomposisi)' },
  2: { id: 'pattern',     nama: 'Pattern Hunter',      ikon: '🔍', desk: 'Menyelesaikan Sektor Ruang Sensor (Pengenalan Pola)' },
  3: { id: 'abstraction', nama: 'Abstraction Master',  ikon: '🧠', desk: 'Menyelesaikan Sektor Pusat Data (Abstraksi)' },
  4: { id: 'algorithm',   nama: 'Algorithm Architect', ikon: '🧭', desk: 'Menyelesaikan Sektor Jalur Navigasi (Algoritma)' },
  5: { id: 'savior',      nama: 'Core Savior',         ikon: '🏆', desk: 'Mengalahkan virus di Core AI' }
};

const ATURAN_XP = {
  pahami: 5,          // tahap 1 Polya benar
  rencana: 5,         // tahap 2 Polya benar
  laksanakan: 10,     // tahap 3 Polya benar
  bonusSekali: 5,     // bonus bila tahap 3 benar pada percobaan pertama
  selesaiSektor: 20,  // bonus menyelesaikan sektor pertama kali
  biayaPetunjuk: 3    // XP berkurang saat membuka petunjuk
};

const ATURAN_ENERGI = { salahPilihan: 10, salahLaksana: 20 };

const Game = {
  idPemain(nama, kelas, absen) {
    return `${nama.trim().toLowerCase()}|${kelas.trim().toUpperCase()}|${String(absen).trim()}`;
  },

  dataBaru(pemain) {
    return {
      pemain, xp: 0, sektorTerbuka: 1, selesai: [], bintang: {}, badge: [],
      skin: 'default', ceritaDilihat: false, riwayat: [], dibuat: new Date().toISOString()
    };
  },

  login(nama, kelas, absen) {
    const id = this.idPemain(nama, kelas, absen);
    const semua = Storage.semuaPemain();
    if (!semua[id]) {
      Storage.simpanPemain(id, this.dataBaru({ nama: nama.trim(), kelas: kelas.trim().toUpperCase(), absen: String(absen).trim() }));
    }
    Storage.setAktif(id);
    return id;
  },

  data() {
    const id = Storage.idAktif();
    if (!id) return null;
    return Storage.semuaPemain()[id] || null;
  },

  simpan(d) {
    const id = Storage.idAktif();
    if (id) Storage.simpanPemain(id, d);
  },

  /* Dipanggil di awal setiap halaman yang butuh login */
  wajibLogin() {
    const d = this.data();
    if (!d) { location.href = 'index.html'; throw new Error('Belum login'); }
    return d;
  },

  tambahXP(jumlah) {
    const d = this.data();
    d.xp = Math.max(0, d.xp + jumlah);
    this.simpan(d);
    return d.xp;
  },

  sudahSelesai(idSektor) { const d = this.data(); return d ? d.selesai.includes(idSektor) : false; },

  /* Catatan untuk data penelitian */
  catat(entri) {
    const d = this.data();
    d.riwayat.push({ waktu: new Date().toISOString(), ...entri });
    this.simpan(d);
  },

  selesaiSektor(idSektor, bintang) {
    const d = this.data();
    let badgeBaru = null;
    let bonus = 0;
    if (!d.selesai.includes(idSektor)) {
      d.selesai.push(idSektor);
      d.xp += ATURAN_XP.selesaiSektor;
      bonus = ATURAN_XP.selesaiSektor;
    }
    d.bintang[idSektor] = Math.max(d.bintang[idSektor] || 0, bintang);
    const b = BADGES[idSektor];
    if (b && !d.badge.includes(b.id)) { d.badge.push(b.id); badgeBaru = b; }
    if (d.sektorTerbuka < idSektor + 1) d.sektorTerbuka = Math.min(5, idSektor + 1);
    this.simpan(d);
    return { badgeBaru, bonus, data: d };
  },

  hitungBintang(jumlahSalah) {
    if (jumlahSalah <= 1) return 3;
    if (jumlahSalah <= 4) return 2;
    return 1;
  },

  resetProgres() {
    const d = this.data();
    const baru = this.dataBaru(d.pemain);
    this.simpan(baru);
  },

  /* Ekspor riwayat ke CSV (untuk analisis penelitian) */
  keCSV(daftarData) {
    const kolom = ['nama', 'kelas', 'absen', 'waktu', 'sektor', 'soal', 'tahap', 'benar', 'percobaan', 'xp_total'];
    const baris = [kolom.join(',')];
    daftarData.forEach(d => {
      d.riwayat.forEach(r => {
        baris.push([d.pemain.nama, d.pemain.kelas, d.pemain.absen, r.waktu, r.sektor, r.soal, r.tahap, r.benar ? 1 : 0, r.percobaan, d.xp]
          .map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','));
      });
    });
    return baris.join('\n');
  }
};

/* Utilitas umum */
function esc(teks) {
  return String(teks ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function acak(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/* Acak sampai urutannya berbeda dari aslinya (agar soal urutkan tidak langsung benar) */
function acakBeda(arr) {
  if (arr.length < 2) return arr.slice();
  let a;
  do { a = acak(arr); } while (a.every((x, i) => x === arr[i]));
  return a;
}
