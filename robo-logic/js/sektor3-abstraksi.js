/* =========================================================
   sektor3-abstraksi.js — Mekanik "pilihpenting":
   memilih informasi penting & membuang yang tidak relevan
   ========================================================= */
window.Mekanik = window.Mekanik || {};

Mekanik.pilihpenting = {
  render(el, data, cek) {
    const urutan = acak(data.kartu.map((_, i) => i));
    const dipilih = new Set();

    function gambar() {
      el.innerHTML = `
        <p class="instruksi">${esc(data.instruksi)}</p>
        <div class="label-kecil">Data masuk · ketuk untuk memilih</div>
        <div class="kartu-data-wrap">
          ${urutan.map(i => `<button class="kartu-data ${dipilih.has(i) ? 'dipilih' : ''}" data-i="${i}"><span class="cek">${dipilih.has(i) ? '✓' : ''}</span><span>${esc(data.kartu[i].teks)}</span></button>`).join('')}
        </div>
        <div class="aksi aksi-antara">
          <span class="redup" style="align-self:center">${dipilih.size} data dipilih</span>
          <button class="btn btn-primer" id="m-cek" ${dipilih.size ? '' : 'disabled'}>▶ Kirim ke Prosesor</button>
        </div>`;
      el.querySelectorAll('.kartu-data').forEach(b => b.onclick = () => {
        Suara.klik(); const i = +b.dataset.i; dipilih.has(i) ? dipilih.delete(i) : dipilih.add(i); gambar();
      });
      el.querySelector('#m-cek').onclick = () => {
        const kurang = data.kartu.filter((k, i) => k.penting && !dipilih.has(i)).length;
        const lebih = data.kartu.filter((k, i) => !k.penting && dipilih.has(i)).length;
        if (!kurang && !lebih) { cek(true); return; }
        const pesan = [];
        if (kurang) pesan.push(`masih ada <b>${kurang}</b> informasi penting yang belum dipilih`);
        if (lebih) pesan.push(`ada <b>${lebih}</b> informasi yang sebenarnya tidak diperlukan`);
        cek(false, `Prosesor menolak: ${pesan.join(' dan ')}. Ingat kembali tujuan misinya!`);
      };
    }
    gambar();
  }
};
