/* Halaman garasi: memilih skin BIT-X berdasarkan XP */
Game.wajibLogin();

function gambarGarasi() {
  const d = Game.data();
  UI.hud(document.getElementById('hud'), { kembali: 'menu.html', teksKembali: 'Menu' });
  const aktif = ambilSkin(d.skin);
  document.getElementById('nama-skin').textContent = aktif.nama;
  document.getElementById('preview').innerHTML = robotSVG(aktif.id, 200);

  const daftar = document.getElementById('daftar-skin');
  daftar.innerHTML = SKINS.map(s => {
    const terbuka = d.xp >= s.syaratXP;
    const dipakai = d.skin === s.id;
    return `
      <button class="skin ${terbuka ? '' : 'terkunci'} ${dipakai ? 'dipakai' : ''}" data-id="${s.id}">
        ${robotSVG(s.id, 70)}
        <div class="nama">${esc(s.nama)}</div>
        <div class="syarat">${dipakai ? '✅ Dipakai' : terbuka ? 'Ketuk untuk memakai' : `🔒 Butuh ${s.syaratXP} XP`}</div>
      </button>`;
  }).join('');

  daftar.querySelectorAll('.skin').forEach(b => b.onclick = () => {
    const s = ambilSkin(b.dataset.id);
    const dd = Game.data();
    if (dd.xp < s.syaratXP) { Suara.salah(); UI.toast(`Butuh ${s.syaratXP - dd.xp} XP lagi untuk membuka ${s.nama}.`, 'gagal'); return; }
    dd.skin = s.id; Game.simpan(dd);
    Suara.benar(); UI.toast(`${s.nama} terpasang!`, 'sukses');
    gambarGarasi();
  });
}
gambarGarasi();
