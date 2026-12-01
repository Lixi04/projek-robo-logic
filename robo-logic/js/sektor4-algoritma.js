/* =========================================================
   sektor4-algoritma.js — Mekanik "grid":
   menyusun blok perintah (MAJU, KIRI, KANAN, ULANGI … AKHIR ULANGI)
   lalu menjalankan robot BIT-X di papan.
   Arah: 0 = atas, 1 = kanan, 2 = bawah, 3 = kiri
   ========================================================= */
window.Mekanik = window.Mekanik || {};

Mekanik.grid = {
  render(el, data, cek) {
    const N = data.ukuran;
    const LANGKAH = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    const NAMA_ARAH = ['atas', 'kanan', 'bawah', 'kiri'];
    const skin = (Game.data() || {}).skin || 'default';
    const bisaUlang = data.tersedia.includes('ulang');
    let program = [];
    let nUlang = 2;
    let berjalan = false;
    let pos = { x: data.start.x, y: data.start.y, arah: data.start.arah };
    let sudut = data.start.arah * 90;

    const adaDinding = (x, y) => data.dinding.some(d => d[0] === x && d[1] === y);

    el.innerHTML = `
      <p class="instruksi">${esc(data.instruksi)}</p>
      <div class="grid-area">
        <div>
          <div class="papan" id="papan" style="--n:${N}">
            ${Array.from({ length: N * N }, (_, k) => {
              const x = k % N, y = Math.floor(k / N);
              const kelas = adaDinding(x, y) ? 'dinding' : (x === data.finish.x && y === data.finish.y ? 'finish' : (x === data.start.x && y === data.start.y ? 'start' : ''));
              return `<div class="sel ${kelas}" data-x="${x}" data-y="${y}"><span class="koordinat">${x},${y}</span>${kelas === 'finish' ? '⚡' : ''}</div>`;
            }).join('')}
            <div class="robot-token" id="token"><div class="putar" id="putar">${robotAtasSVG(skin)}</div></div>
          </div>
          <div class="legenda"><span>🤖 BIT-X (segitiga = arah hadap)</span><span>⚡ Stasiun tujuan</span><span>▨ Dinding laser</span></div>
        </div>
        <div>
          <div class="label-kecil">Program BIT-X · <span id="hitung"></span> · ketuk blok untuk menghapus</div>
          <div class="program" id="program"></div>
          <div class="palet">
            <button class="btn" data-cmd="maju">⬆ Maju</button>
            <button class="btn" data-cmd="kiri">↺ Kiri</button>
            <button class="btn" data-cmd="kanan">↻ Kanan</button>
            ${bisaUlang ? `
            <div class="btn btn-ulang palet-ulang" style="cursor:default">
              <button class="mini-btn" id="ulang-kurang">−</button>
              <button class="btn" data-cmd="ulang" style="padding:6px 8px">🔁 Ulangi</button>
              <b id="n-ulang">${nUlang}</b>×
              <button class="mini-btn" id="ulang-tambah">+</button>
            </div>
            <button class="btn" data-cmd="akhir">⏹ Akhir Ulangi</button>` : ''}
          </div>
          <div class="aksi">
            <button class="btn" id="m-hapus">🗑 Hapus Semua</button>
            <button class="btn btn-primer" id="m-jalan">▶ Jalankan</button>
          </div>
        </div>
      </div>`;

    const papan = el.querySelector('#papan');
    const token = el.querySelector('#token');
    const putar = el.querySelector('#putar');
    const daftar = el.querySelector('#program');

    function sel(x, y) { return papan.querySelector(`.sel[data-x="${x}"][data-y="${y}"]`); }
    function letakkan() {
      const s = sel(pos.x, pos.y);
      token.style.left = s.offsetLeft + 'px';
      token.style.top = s.offsetTop + 'px';
      token.style.width = s.offsetWidth + 'px';
      token.style.height = s.offsetHeight + 'px';
      putar.style.transform = `rotate(${sudut}deg)`;
    }
    function keAwal() {
      pos = { x: data.start.x, y: data.start.y, arah: data.start.arah };
      sudut = data.start.arah * 90;
      letakkan();
    }

    function gambarProgram(aktif = -1) {
      el.querySelector('#hitung').textContent = `${program.length}/${data.maksPerintah} blok`;
      if (!program.length) { daftar.innerHTML = '<div class="kosong">Belum ada perintah. Ketuk tombol di bawah untuk menambah.</div>'; return; }
      let kedalaman = 0;
      daftar.innerHTML = program.map((c, i) => {
        if (c.k === 'akhir') kedalaman = Math.max(0, kedalaman - 1);
        const indent = kedalaman * 18;
        if (c.k === 'ulang') kedalaman++;
        const label = { maju: '⬆ MAJU', kiri: '↺ BELOK KIRI', kanan: '↻ BELOK KANAN', ulang: `🔁 ULANGI ${c.n}×`, akhir: '⏹ AKHIR ULANGI' }[c.k];
        const kelas = { maju: '', kiri: 'belok', kanan: 'belok', ulang: 'ulang', akhir: 'akhir' }[c.k];
        return `<div class="blok ${kelas} ${i === aktif ? 'aktif' : ''}" data-i="${i}" style="margin-left:${indent}px"><span>${i + 1}. ${label}</span><span class="hapus">✕</span></div>`;
      }).join('');
      daftar.querySelectorAll('.blok').forEach(b => b.onclick = () => {
        if (berjalan) return; Suara.klik(); program.splice(+b.dataset.i, 1); gambarProgram();
      });
    }

    /* Mengubah program bertingkat (dengan ULANGI) menjadi daftar langkah datar */
    function urai(prog) {
      const tumpukan = [[]];
      const jumlah = [];
      for (const c of prog) {
        if (c.k === 'ulang') { tumpukan.push([]); jumlah.push(c.n); }
        else if (c.k === 'akhir') {
          if (tumpukan.length === 1) throw 'Ada blok "AKHIR ULANGI" tanpa blok "ULANGI" sebelumnya.';
          const isi = tumpukan.pop(); const n = jumlah.pop();
          if (!isi.length) throw 'Blok "ULANGI" masih kosong. Masukkan perintah di antara ULANGI dan AKHIR ULANGI.';
          for (let i = 0; i < n; i++) tumpukan[tumpukan.length - 1].push(...isi);
        } else tumpukan[tumpukan.length - 1].push(c.k);
        if (tumpukan[0].length > 200) throw 'Program terlalu panjang.';
      }
      if (tumpukan.length > 1) throw 'Blok "ULANGI" belum ditutup dengan "AKHIR ULANGI".';
      return tumpukan[0];
    }

    function aturTombol(nonaktif) {
      el.querySelectorAll('.palet button, #m-hapus, #m-jalan').forEach(b => b.disabled = nonaktif);
    }

    function jalankan() {
      if (berjalan) return;
      if (!program.length) { UI.toast('Program masih kosong.'); return; }
      let langkah;
      try { langkah = urai(program); }
      catch (pesan) { Suara.salah(); cek(false, pesan); return; }

      berjalan = true; aturTombol(true); keAwal();
      let i = 0;
      const gagal = (pesan) => {
        token.classList.remove('tabrak'); void token.offsetWidth; token.classList.add('tabrak');
        setTimeout(() => { berjalan = false; aturTombol(false); keAwal(); cek(false, pesan); }, 650);
      };
      const tik = () => {
        if (i >= langkah.length) {
          if (pos.x === data.finish.x && pos.y === data.finish.y) { berjalan = false; aturTombol(false); cek(true); }
          else gagal(`Program selesai, tapi BIT-X berhenti di kotak (${pos.x},${pos.y}) menghadap ${NAMA_ARAH[pos.arah]}, belum di ⚡ (${data.finish.x},${data.finish.y}).`);
          return;
        }
        const cmd = langkah[i];
        Suara.gerak();
        if (cmd === 'kiri') { pos.arah = (pos.arah + 3) % 4; sudut -= 90; letakkan(); }
        else if (cmd === 'kanan') { pos.arah = (pos.arah + 1) % 4; sudut += 90; letakkan(); }
        else {
          const nx = pos.x + LANGKAH[pos.arah][0], ny = pos.y + LANGKAH[pos.arah][1];
          if (nx < 0 || ny < 0 || nx >= N || ny >= N) { gagal(`Pada langkah ke-${i + 1}, BIT-X keluar dari papan! Periksa arah hadapnya sebelum MAJU.`); return; }
          if (adaDinding(nx, ny)) { gagal(`Pada langkah ke-${i + 1}, BIT-X menabrak dinding laser di kotak (${nx},${ny}).`); return; }
          pos.x = nx; pos.y = ny; letakkan();
        }
        i++;
        setTimeout(tik, 420);
      };
      setTimeout(tik, 250);
    }

    el.querySelectorAll('[data-cmd]').forEach(b => b.onclick = () => {
      if (berjalan) return;
      if (program.length >= data.maksPerintah) { UI.toast(`Maksimal ${data.maksPerintah} blok perintah. Coba gunakan cara yang lebih efisien.`, 'gagal'); return; }
      Suara.klik();
      const k = b.dataset.cmd;
      program.push(k === 'ulang' ? { k, n: nUlang } : { k });
      gambarProgram();
      daftar.scrollTop = daftar.scrollHeight;
    });
    if (bisaUlang) {
      el.querySelector('#ulang-kurang').onclick = () => { nUlang = Math.max(2, nUlang - 1); el.querySelector('#n-ulang').textContent = nUlang; };
      el.querySelector('#ulang-tambah').onclick = () => { nUlang = Math.min(9, nUlang + 1); el.querySelector('#n-ulang').textContent = nUlang; };
    }
    el.querySelector('#m-hapus').onclick = () => { Suara.klik(); program = []; gambarProgram(); keAwal(); };
    el.querySelector('#m-jalan').onclick = jalankan;

    gambarProgram();
    requestAnimationFrame(keAwal);
    const saatResize = () => { if (document.body.contains(papan)) letakkan(); else window.removeEventListener('resize', saatResize); };
    window.addEventListener('resize', saatResize);
  }
};
