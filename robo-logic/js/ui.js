/* =========================================================
   ui.js — Komponen tampilan bersama: HUD, modal, toast
   ========================================================= */
const UI = {
  /* Bar atas berisi profil pemain + XP + tombol suara */
  hud(el, opsi = {}) {
    const d = Game.data();
    if (!el || !d) return;
    const kembali = opsi.kembali ? `<a class="link-kembali" href="${opsi.kembali}">← ${esc(opsi.teksKembali || 'Kembali')}</a>` : '';
    el.innerHTML = `
      <div class="hud-kiri">
        ${kembali}
        <div class="hud-avatar">${robotSVG(d.skin, 34)}</div>
        <div><div class="hud-nama">${esc(d.pemain.nama)}</div><div class="hud-kelas">Kelas ${esc(d.pemain.kelas)} · Absen ${esc(d.pemain.absen)}</div></div>
      </div>
      <div class="hud-kanan">
        <span class="chip">⚡ <b id="hud-xp">${d.xp}</b> XP</span>
        <span class="chip">🏅 <b>${d.badge.length}</b>/5</span>
        <button class="btn-ikon" id="btn-suara" title="Suara">${Suara.aktif() ? '🔊' : '🔇'}</button>
      </div>`;
    el.querySelector('#btn-suara').onclick = (e) => { const on = Suara.toggle(); e.currentTarget.textContent = on ? '🔊' : '🔇'; Suara.klik(); };
  },

  perbaruiXP() {
    const d = Game.data();
    const el = document.getElementById('hud-xp');
    if (el && d) { el.textContent = d.xp; el.parentElement.classList.remove('pop'); void el.offsetWidth; el.parentElement.classList.add('pop'); }
  },

  toast(pesan, tipe = '') {
    let wadah = document.querySelector('.toast-wadah');
    if (!wadah) { wadah = document.createElement('div'); wadah.className = 'toast-wadah'; document.body.appendChild(wadah); }
    const t = document.createElement('div');
    t.className = `toast ${tipe}`;
    t.innerHTML = pesan;
    wadah.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  },

  /* modal({judul, isi (HTML), tombol:[{teks, kelas, aksi}], tutupLuar}) */
  modal({ judul = '', isi = '', tombol = [{ teks: 'OK', kelas: 'btn-primer' }], tutupLuar = true }) {
    const latar = document.createElement('div');
    latar.className = 'modal-latar';
    latar.innerHTML = `<div class="modal panel panel-sudut pop">${judul ? `<h2>${judul}</h2>` : ''}<div class="modal-isi">${isi}</div><div class="aksi"></div></div>`;
    const tutup = () => latar.remove();
    const aksiEl = latar.querySelector('.aksi');
    tombol.forEach(t => {
      const b = document.createElement('button');
      b.className = `btn ${t.kelas || ''}`;
      b.textContent = t.teks;
      b.onclick = () => { Suara.klik(); const tetap = t.aksi && t.aksi(latar) === false; if (!tetap) tutup(); };
      aksiEl.appendChild(b);
    });
    if (tutupLuar) latar.addEventListener('click', e => { if (e.target === latar) tutup(); });
    document.body.appendChild(latar);
    return { tutup, el: latar };
  },

  konfirmasi(judul, isi, aksiYa, teksYa = 'Ya') {
    return this.modal({ judul, isi, tombol: [{ teks: 'Batal' }, { teks: teksYa, kelas: 'btn-primer', aksi: aksiYa }] });
  },

  unduh(namaFile, isi, tipe = 'text/csv;charset=utf-8') {
    try {
      const blob = new Blob(['﻿' + isi], { type: tipe });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = namaFile;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    } catch (e) { /* fallback di modal */ }
  }
};
