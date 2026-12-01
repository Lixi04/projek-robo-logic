/* Halaman statis (petunjuk & tentang): HUD bisa tampil tanpa login */
(function () {
  const hud = document.getElementById('hud');
  if (Game.data()) {
    UI.hud(hud, { kembali: 'menu.html', teksKembali: 'Menu' });
  } else {
    hud.innerHTML = `<a class="link-kembali" href="index.html">← Beranda</a><span class="subjudul">ROBO-LOGIC</span>`;
  }
  const r = document.getElementById('robot-tentang');
  if (r) r.innerHTML = robotSVG((Game.data() || {}).skin || 'default', 120);
})();
