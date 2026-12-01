/* Halaman profil, badge, dan ekspor data penelitian */
Game.wajibLogin();

function gambarProfil() {
  const d = Game.data();
  UI.hud(document.getElementById('hud'), { kembali: 'menu.html', teksKembali: 'Menu' });

  const jawaban = d.riwayat.filter(r => ['pahami', 'rencana', 'laksanakan'].includes(r.tahap));
  const benar = jawaban.filter(r => r.benar === true).length;
  const akurasi = jawaban.length ? Math.round(benar / jawaban.length * 100) : 0;
  const totalBintang = Object.values(d.bintang).reduce((a, b) => a + b, 0);

  document.getElementById('statistik').innerHTML = [
    [d.xp, 'Total XP'],
    [`${d.selesai.length}/5`, 'Sektor selesai'],
    [`${d.badge.length}/5`, 'Badge'],
    [`${totalBintang}/15`, 'Bintang'],
    [jawaban.length, 'Total jawaban'],
    [`${akurasi}%`, 'Ketepatan jawaban']
  ].map(([a, k]) => `<div class="stat"><div class="angka">${a}</div><div class="ket">${k}</div></div>`).join('');

  document.getElementById('badge').innerHTML = Object.values(BADGES).map(b => `
    <div class="badge ${d.badge.includes(b.id) ? '' : 'terkunci'}">
      <span class="ikon">${b.ikon}</span>
      <div class="nama">${esc(b.nama)}</div>
      <div class="desk">${esc(b.desk)}</div>
    </div>`).join('');

  document.getElementById('tabel-sektor').innerHTML = SEKTOR.map(s => {
    const selesai = d.selesai.includes(s.id);
    const terkunci = s.id > d.sektorTerbuka;
    const b = d.bintang[s.id] || 0;
    return `<tr><td>${s.ikon} ${esc(s.nama)}</td><td>${esc(s.pilar)}</td>
      <td>${selesai ? '<span style="color:var(--hijau)">Selesai</span>' : terkunci ? '<span class="redup">🔒 Terkunci</span>' : '<span style="color:var(--kuning)">Terbuka</span>'}</td>
      <td>${'⭐'.repeat(b)}<span style="opacity:.2">${'⭐'.repeat(3 - b)}</span></td></tr>`;
  }).join('');
}

function ekspor(daftar, namaFile) {
  const csv = Game.keCSV(daftar);
  UI.unduh(namaFile, csv);
  UI.modal({
    judul: '⬇ Ekspor Data',
    isi: `<p class="redup" style="font-size:.85rem;margin-bottom:8px">Jika file tidak terunduh otomatis, salin data di bawah lalu tempel ke Excel/Notepad dan simpan sebagai <b>${esc(namaFile)}</b>.</p><textarea class="data-csv" readonly>${esc(csv)}</textarea>`,
    tombol: [{ teks: 'Salin', aksi: (el) => { const t = el.querySelector('textarea'); t.select(); try { navigator.clipboard.writeText(t.value); } catch (e) { document.execCommand('copy'); } UI.toast('Data disalin.', 'sukses'); return false; } }, { teks: 'Tutup', kelas: 'btn-primer' }]
  });
}

document.getElementById('ekspor-saya').onclick = () => {
  const d = Game.data();
  ekspor([d], `robologic_${d.pemain.kelas}_${d.pemain.absen}.csv`);
};
document.getElementById('ekspor-semua').onclick = () => {
  ekspor(Object.values(Storage.semuaPemain()), `robologic_semua_pemain.csv`);
};
document.getElementById('reset').onclick = () => {
  UI.konfirmasi('Reset progres?', '<p>Semua XP, badge, bintang, dan riwayat jawabanmu akan dihapus. Tindakan ini tidak bisa dibatalkan.</p>', () => {
    Game.resetProgres(); UI.toast('Progres direset.', 'sukses'); gambarProfil();
  }, 'Reset');
};

gambarProfil();
