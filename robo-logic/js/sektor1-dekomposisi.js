/* =========================================================
   sektor1-dekomposisi.js — Mekanik "urutkan" & "kelompok"
   Interaksi memakai KETUK (tap) agar lancar di HP maupun laptop.
   Setiap mekanik memanggil cek(benar, pesanDebug) saat dijalankan.
   ========================================================= */
window.Mekanik = window.Mekanik || {};

/* ---------- URUTKAN: menyusun langkah dengan urutan benar ---------- */
Mekanik.urutkan = {
  render(el, data, cek) {
    const benar = data.langkah;
    const awal = () => acakBeda(benar.map((t, i) => ({ t, i })));
    let kolam = awal();
    let jawab = [];

    function gambar() {
      const kosong = benar.length - jawab.length;
      el.innerHTML = `
        <p class="instruksi">${esc(data.instruksi)}</p>
        <div class="label-kecil">Urutan kamu · ketuk untuk mengembalikan</div>
        <ol class="daftar-jawab">
          ${jawab.map((x, k) => `<li class="item-urut" data-k="${k}"><span class="no">${k + 1}</span>${esc(x.t)}</li>`).join('')}
          ${Array.from({ length: kosong }, (_, k) => `<li class="item-urut kosong"><span class="no">${jawab.length + k + 1}</span>…</li>`).join('')}
        </ol>
        <div class="label-kecil">Kepingan langkah · ketuk untuk memasang</div>
        <div class="kolam">${kolam.map((x, k) => `<button class="keping" data-p="${k}">${esc(x.t)}</button>`).join('') || '<span class="redup">Semua kepingan sudah dipasang ✔</span>'}</div>
        <div class="aksi">
          <button class="btn" id="m-reset">↺ Reset</button>
          <button class="btn btn-primer" id="m-cek" ${kosong ? 'disabled' : ''}>▶ Jalankan</button>
        </div>`;

      el.querySelectorAll('.keping').forEach(b => b.onclick = () => { Suara.klik(); jawab.push(kolam.splice(+b.dataset.p, 1)[0]); gambar(); });
      el.querySelectorAll('.item-urut[data-k]').forEach(li => li.onclick = () => { Suara.klik(); kolam.push(jawab.splice(+li.dataset.k, 1)[0]); gambar(); });
      el.querySelector('#m-reset').onclick = () => { Suara.klik(); kolam = awal(); jawab = []; gambar(); };
      el.querySelector('#m-cek').onclick = () => {
        const items = el.querySelectorAll('.item-urut[data-k]');
        const salahKe = jawab.findIndex((x, k) => x.i !== k);
        if (salahKe === -1) {
          items.forEach(li => li.classList.add('benar'));
          cek(true);
        } else {
          items[salahKe].classList.add('salah');
          const sebelum = salahKe > 0 ? ` Langkah 1–${salahKe} sudah benar.` : '';
          cek(false, `Langkah ke-${salahKe + 1} belum tepat.${sebelum} Periksa lagi urutan mulai dari langkah yang ditandai merah.`);
        }
      };
    }
    gambar();
  }
};

/* ---------- KELOMPOK: memasukkan tugas ke sub-masalah ---------- */
Mekanik.kelompok = {
  render(el, data, cek) {
    const urutan = acak(data.item.map((_, i) => i));
    let penempatan = {}; // indeksItem -> indeksKategori
    let dipilih = null;

    function gambar(tandaiSalah = []) {
      const sisa = urutan.filter(i => penempatan[i] === undefined);
      el.innerHTML = `
        <p class="instruksi">${esc(data.instruksi)}</p>
        <div class="label-kecil">Daftar tugas</div>
        <div class="kolam">${sisa.map(i => `<button class="keping ${dipilih === i ? 'dipilih' : ''}" data-i="${i}">${esc(data.item[i].t)}</button>`).join('') || '<span class="redup">Semua tugas sudah dikelompokkan ✔</span>'}</div>
        <div class="kategori-wrap">
          ${data.kategori.map((k, ki) => `
            <div class="kategori ${dipilih !== null ? 'siap' : ''}" data-k="${ki}">
              <div class="kategori-judul">${esc(k)}</div>
              ${urutan.filter(i => penempatan[i] === ki).map(i => `<button class="keping kecil ${tandaiSalah.includes(i) ? 'salah' : ''}" data-kembali="${i}">${esc(data.item[i].t)} ✕</button>`).join('')}
            </div>`).join('')}
        </div>
        <div class="aksi">
          <button class="btn" id="m-reset">↺ Reset</button>
          <button class="btn btn-primer" id="m-cek" ${sisa.length ? 'disabled' : ''}>▶ Jalankan</button>
        </div>`;

      el.querySelectorAll('.kolam .keping').forEach(b => b.onclick = () => {
        Suara.klik(); const i = +b.dataset.i; dipilih = dipilih === i ? null : i; gambar();
      });
      el.querySelectorAll('.kategori').forEach(kat => kat.onclick = () => {
        if (dipilih === null) { UI.toast('Ketuk salah satu tugas terlebih dahulu.'); return; }
        Suara.klik(); penempatan[dipilih] = +kat.dataset.k; dipilih = null; gambar();
      });
      el.querySelectorAll('[data-kembali]').forEach(b => b.onclick = (e) => {
        e.stopPropagation(); Suara.klik(); delete penempatan[+b.dataset.kembali]; gambar();
      });
      el.querySelector('#m-reset').onclick = () => { Suara.klik(); penempatan = {}; dipilih = null; gambar(); };
      el.querySelector('#m-cek').onclick = () => {
        const salah = urutan.filter(i => penempatan[i] !== data.item[i].k);
        if (!salah.length) cek(true);
        else { gambar(salah); cek(false, `${salah.length} tugas masih berada di kelompok yang kurang tepat (ditandai merah). Ketuk tugas itu untuk memindahkannya.`); }
      };
    }
    gambar();
  }
};
