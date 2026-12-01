/* =========================================================
   sektor2-pola.js — Mekanik "pola": melengkapi deret
   ========================================================= */
window.Mekanik = window.Mekanik || {};

Mekanik.pola = {
  render(el, data, cek) {
    const opsi = acak(data.opsi);
    el.innerHTML = `
      <p class="instruksi">${esc(data.instruksi)}</p>
      <div class="deret">
        ${data.deret.map(x => `<div class="tile">${esc(x)}</div>`).join('')}
        <div class="tile tanya" id="tile-tanya">?</div>
      </div>
      <div class="label-kecil" style="text-align:center">Pilih jawaban</div>
      <div class="opsi-pola">${opsi.map(x => `<button class="tile" data-v="${esc(x)}">${esc(x)}</button>`).join('')}</div>`;

    el.querySelectorAll('.opsi-pola .tile').forEach(b => b.onclick = () => {
      const nilai = b.dataset.v;
      if (nilai === data.benar) {
        const t = el.querySelector('#tile-tanya');
        t.textContent = nilai; t.classList.remove('tanya'); t.classList.add('terisi', 'pop');
        el.querySelectorAll('.opsi-pola .tile').forEach(x => x.disabled = true);
        cek(true);
      } else {
        b.classList.add('salah', 'getar'); b.disabled = true;
        cek(false, data.debug || 'Perhatikan lagi apa yang berulang atau berubah pada deret tersebut.');
      }
    });
  }
};
