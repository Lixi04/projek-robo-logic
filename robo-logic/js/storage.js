/* =========================================================
   storage.js — Menyimpan & mengambil data (localStorage)
   Data per pemain disimpan agar satu perangkat (mis. komputer lab)
   bisa dipakai beberapa siswa sekaligus.
   ========================================================= */
const Storage = (() => {
  const KEY_PEMAIN = 'robologic_pemain';
  const KEY_AKTIF = 'robologic_aktif';
  const KEY_SETELAN = 'robologic_setelan';
  const memori = {}; // cadangan bila browser memblokir penyimpanan

  function ambil(kunci) {
    try { const v = localStorage.getItem(kunci); if (v !== null) return JSON.parse(v); } catch (e) { /* lanjut */ }
    try { const v = sessionStorage.getItem(kunci); if (v !== null) return JSON.parse(v); } catch (e) { /* lanjut */ }
    return kunci in memori ? memori[kunci] : null;
  }
  function simpan(kunci, nilai) {
    memori[kunci] = nilai;
    const teks = JSON.stringify(nilai);
    try { localStorage.setItem(kunci, teks); return; } catch (e) { /* lanjut */ }
    try { sessionStorage.setItem(kunci, teks); } catch (e) { /* abaikan */ }
  }
  function hapus(kunci) {
    delete memori[kunci];
    try { localStorage.removeItem(kunci); } catch (e) { /* abaikan */ }
    try { sessionStorage.removeItem(kunci); } catch (e) { /* abaikan */ }
  }

  return {
    semuaPemain() { return ambil(KEY_PEMAIN) || {}; },
    simpanPemain(id, data) { const semua = this.semuaPemain(); semua[id] = data; simpan(KEY_PEMAIN, semua); },
    hapusPemain(id) { const semua = this.semuaPemain(); delete semua[id]; simpan(KEY_PEMAIN, semua); },
    idAktif() { return ambil(KEY_AKTIF); },
    setAktif(id) { simpan(KEY_AKTIF, id); },
    keluar() { hapus(KEY_AKTIF); },
    setelan() { return ambil(KEY_SETELAN) || { suara: true }; },
    simpanSetelan(s) { simpan(KEY_SETELAN, s); }
  };
})();
