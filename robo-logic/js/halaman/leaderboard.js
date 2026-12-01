/* Halaman leaderboard (lokal per perangkat) */
Game.wajibLogin();
UI.hud(document.getElementById('hud'), { kembali: 'menu.html', teksKembali: 'Menu' });

const semua = Storage.semuaPemain();
const idSaya = Storage.idAktif();
const pemain = Object.entries(semua).map(([id, d]) => ({ id, ...d }));
const kelasUnik = [...new Set(pemain.map(p => p.pemain.kelas))].sort();

const filter = document.getElementById('filter-kelas');
filter.innerHTML = `<option value="">Semua kelas</option>` + kelasUnik.map(k => `<option>${esc(k)}</option>`).join('');
filter.value = (semua[idSaya] && semua[idSaya].pemain.kelas) || '';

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
    </tr>`).join('') || '<tr><td colspan="6" class="redup">Belum ada pemain.</td></tr>';
}
filter.onchange = gambarTabel;
gambarTabel();
