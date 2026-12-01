/* Halaman splash + login */
document.getElementById('splash-robot').innerHTML = robotSVG('default', 170);
document.getElementById('login-robot').innerHTML = robotSVG('default', 80);

const pesanMuat = ['MENGAKTIFKAN SISTEM…', 'MEMUAT MODUL AI…', 'MENGHUBUNGKAN BIT-X…', 'SIAP!'];
let k = 0;
const timer = setInterval(() => {
  k++;
  if (k < pesanMuat.length) document.getElementById('teks-muat').textContent = pesanMuat[k];
}, 500);

setTimeout(() => {
  clearInterval(timer);
  document.getElementById('splash').classList.add('tersembunyi');
  document.getElementById('login').classList.remove('tersembunyi');
  tampilLanjut();
}, 2100);

function tampilLanjut() {
  const d = Game.data();
  const wadah = document.getElementById('lanjut-wadah');
  if (!d) { wadah.innerHTML = ''; return; }
  wadah.innerHTML = `
    <div class="panel" style="padding:14px;margin-bottom:16px;text-align:center">
      <div class="redup" style="font-size:.85rem">Selamat datang kembali,</div>
      <div style="font-family:var(--font-judul);font-weight:700;margin:4px 0 10px">${esc(d.pemain.nama)} · ${esc(d.pemain.kelas)}</div>
      <a class="btn btn-ungu btn-blok" href="menu.html">▶ Lanjutkan Misi</a>
    </div>
    <div class="label-kecil" style="text-align:center">atau masuk sebagai pemain lain</div>`;
}

document.getElementById('form-login').addEventListener('submit', (e) => {
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const kelas = document.getElementById('kelas').value.trim();
  const absen = document.getElementById('absen').value.trim();
  if (nama.length < 2) { UI.toast('Nama minimal 2 huruf.', 'gagal'); return; }
  if (!kelas || !absen) { UI.toast('Lengkapi kelas dan nomor absen.', 'gagal'); return; }
  Suara.naik();
  Game.login(nama, kelas, absen);
  setTimeout(() => { location.href = 'menu.html'; }, 400);
});
