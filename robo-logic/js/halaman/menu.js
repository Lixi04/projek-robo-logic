/* Halaman menu utama */
const d = Game.wajibLogin();
UI.hud(document.getElementById('hud'));
document.getElementById('robot-besar').innerHTML = robotSVG(d.skin, 190);

const namaDepan = d.pemain.nama.split(' ')[0];
const sapaan = d.selesai.includes(5)
  ? `Halo, ${namaDepan}! Kota sudah aman berkatmu. Mau latihan lagi atau mengejar bintang 3?`
  : d.selesai.length
    ? `Kerja bagus, ${namaDepan}! Masih ada ${5 - d.selesai.length} sektor yang menunggu. Ayo lanjutkan!`
    : `Halo, ${namaDepan}! Siap menyelamatkan Neo-Bumigora dari VIRUS-Z?`;
document.getElementById('sapaan').textContent = sapaan;

const persen = Math.round(d.selesai.length / 5 * 100);
document.getElementById('bar-progres').style.width = persen + '%';
document.getElementById('teks-progres').textContent = `${d.selesai.length} dari 5 sektor selesai (${persen}%)`;

document.getElementById('keluar').onclick = () => {
  UI.konfirmasi('Keluar?', '<p>Progresmu tetap tersimpan di perangkat ini. Kamu bisa masuk lagi dengan nama, kelas, dan absen yang sama.</p>', () => {
    Storage.keluar(); location.href = 'index.html';
  }, 'Keluar');
};
