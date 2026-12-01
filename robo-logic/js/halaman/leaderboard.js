/* Halaman leaderboard (lokal per perangkat) + hapus pemain */
Game.wajibLogin();
UI.hud(document.getElementById('hud'), { kembali: 'menu.html', teksKembali: 'Menu' });

const filter = document.getElementById('filter-kelas');
let semua = {};
let pemain = [];
const idSaya = Storage.idAktif();

function muatData() {
  semua = Storage.semuaPemain();
  pemain = Object.entries(semua).map(([id, d]) => ({ id, ...d }));
  const pilihan = filter.value;
  const kelasUnik = [...new Set(pemain.map(p => p.pemain.kelas))].sort();
  filter.innerHTML = `<option value="">Semua kelas</option>` + kelasUnik.map(k => `<option>${esc(k)}</option>`).join('');
  filter.value = kelasUnik.includes(pilihan) ? pilihan : '';
}

function gambarTabel() {
  const k = filter.value;
  const urut = pemain.filter(p => !k || p.pemain.kelas === k).sort((a, b) => b.xp - a.xp || b.selesai.length - a.selesai.length);
  const medali = ['🥇', '🥈', '🥉'];
  document.getElementById('isi-tabel').innerHTML = urut.map((p, i) => `
    <tr class="${p.id === idSaya ? 'saya' : ''}">
      <td class="peringkat">${medali[i] || i + 1}</td>
      <td><span style="display:inline-flex;align-items:center;gap:8px">${robotSVG(p.skin, 26)} ${esc(p.pemain.nama)}${p.id === idSaya ? ' <span class="chip" style="font-size:.65rem;padding:2px 8px">Kamu</span>' : ''}</span></td>
      <td>${esc(p.pemain.kelas)}</td>
      <td><b style="color:var(--cyan);font-family:var(--font-judul)">${p.xp}</b></td>
      <td>${p.badge.length}/5</td>
      <td>${p.selesai.length}/5</td>
      <td><button class="btn-ikon" data-hapus="${esc(p.id)}" title="Hapus pemain">🗑</button></td>
    </tr>`).join('') || '<tr><td colspan="7" class="redup">Belum ada pemain.</td></tr>';

  document.querySelectorAll('[data-hapus]').forEach(b => b.onclick = () => {
    const id = b.dataset.hapus;
    const p = semua[id];
    if (!p) return;
    const diriSendiri = id === idSaya;
    UI.konfirmasi(
      'Hapus pemain?',
      `<p>Data <b>${esc(p.pemain.nama)}</b> (kelas ${esc(p.pemain.kelas)}, absen ${esc(p.pemain.absen)}) beserta XP, badge, dan riwayat jawabannya akan dihapus dari perangkat ini.</p>
       ${diriSendiri ? '<p style="margin-top:8px;color:#FF8A9F">Ini akun yang sedang kamu pakai. Setelah dihapus, kamu akan diarahkan ke halaman login.</p>' : ''}
       <p class="redup" style="margin-top:8px">Tips: ekspor data dulu di halaman Profil jika masih dibutuhkan untuk penelitian.</p>`,
      () => {
        Storage.hapusPemain(id);
        if (diriSendiri) { Storage.keluar(); location.href = 'index.html'; return; }
        UI.toast('Pemain dihapus.', 'sukses');
        muatData(); gambarTabel();
      },
      'Hapus'
    );
  });
}

document.getElementById('hapus-semua').onclick = () => {
  UI.konfirmasi(
    'Hapus semua pemain?',
    `<p>Semua <b>${pemain.length}</b> pemain di perangkat ini akan dihapus, termasuk akunmu sendiri. Tindakan ini tidak bisa dibatalkan.</p>
     <p class="redup" style="margin-top:8px">Ekspor data dulu di halaman Profil (Ekspor Semua Pemain) jika masih dibutuhkan.</p>`,
    () => {
      Object.keys(Storage.semuaPemain()).forEach(id => Storage.hapusPemain(id));
      Storage.keluar();
      location.href = 'index.html';
    },
    'Hapus Semua'
  );
};

filter.onchange = gambarTabel;
muatData();
filter.value = (semua[idSaya] && semua[idSaya].pemain.kelas) || '';
gambarTabel();
