/* =========================================================
   sektor5-boss.js — Mode Boss: bar kekuatan VIRUS-Z
   Sektor 5 memakai ulang semua mekanik (urutkan, pola,
   pilihpenting, grid). File ini menambah tampilan boss.
   ========================================================= */
const ModeBoss = {
  el: null,
  pasang(wadah, jumlahTahap) {
    this.el = document.createElement('div');
    this.el.className = 'panel naik-muncul';
    this.el.style.borderColor = 'rgba(255,23,68,.55)';
    this.el.innerHTML = `
      <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
        <div style="font-size:2.2rem" class="mengambang">🦠</div>
        <div style="flex:1;min-width:200px">
          <div style="font-family:var(--font-judul);font-size:.8rem;letter-spacing:.12em;color:#FF8A9F">VIRUS-Z · KEKUATAN</div>
          <div class="bar-energi" style="margin-top:6px;border-color:rgba(255,23,68,.5)"><div id="bar-virus" style="width:100%;background:linear-gradient(90deg,#FF1744,#D500F9)"></div></div>
        </div>
        <b id="persen-virus" style="font-family:var(--font-judul);color:#FF8A9F">100%</b>
      </div>`;
    wadah.prepend(this.el);
    this.jumlah = jumlahTahap;
  },
  perbarui(tahapSelesai) {
    if (!this.el) return;
    const sisa = Math.max(0, Math.round(100 * (1 - tahapSelesai / this.jumlah)));
    this.el.querySelector('#bar-virus').style.width = sisa + '%';
    this.el.querySelector('#persen-virus').textContent = sisa + '%';
    this.el.classList.remove('getar'); void this.el.offsetWidth; this.el.classList.add('getar');
  }
};
