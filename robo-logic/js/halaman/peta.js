/* Halaman peta kota: memilih sektor + cerita pembuka */
const data = Game.wajibLogin();
UI.hud(document.getElementById('hud'), { kembali: 'menu.html', teksKembali: 'Menu' });

const POSISI = { 1: [16, 80], 2: [47, 66], 3: [82, 76], 4: [70, 36], 5: [30, 20] };

function gambarPeta() {
  const d = Game.data();
  const titik = SEKTOR.map(s => POSISI[s.id].join(',')).join(' ');
  const el = document.getElementById('peta');
  el.innerHTML = `
    <svg class="jalur" viewBox="0 0 100 100" preserveAspectRatio="none">
      <polyline points="${titik}" fill="none" stroke="rgba(0,229,255,.15)" stroke-width="6" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
      <polyline class="garis-alir" points="${titik}" fill="none" stroke="#00E5FF" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>
    </svg>
    ${SEKTOR.map(s => {
      const [x, y] = POSISI[s.id];
      const terkunci = s.id > d.sektorTerbuka;
      const selesai = d.selesai.includes(s.id);
      const b = d.bintang[s.id] || 0;
      return `
        <button class="node ${terkunci ? 'terkunci' : ''} ${selesai ? 'selesai' : ''} ${s.boss ? 'boss' : ''}" style="left:${x}%;top:${y}%" data-id="${s.id}">
          <div class="node-lingkar">${terkunci ? '🔒' : s.ikon}</div>
          <div class="node-nama">${s.id}. ${esc(s.nama)}</div>
          <div class="node-pilar">${esc(s.pilar)}</div>
          <div class="node-bintang">${selesai ? '⭐'.repeat(b) + '<span style="opacity:.25">' + '⭐'.repeat(3 - b) + '</span>' : (terkunci ? '' : '<span style="color:var(--kuning)">● siap</span>')}</div>
        </button>`;
    }).join('')}`;

  el.querySelectorAll('.node').forEach(n => n.onclick = () => {
    const s = SEKTOR.find(x => x.id === +n.dataset.id);
    Suara.klik();
    if (n.classList.contains('terkunci')) {
      UI.toast(`🔒 Selesaikan Sektor ${s.id - 1} terlebih dahulu.`, 'gagal');
      return;
    }
    UI.modal({
      judul: `${s.ikon} Sektor ${s.id}: ${esc(s.nama)}`,
      isi: `<p><b>Pilar:</b> ${esc(s.pilar)}</p><p style="margin-top:8px">${esc(s.briefing)}</p>
            <p class="redup" style="margin-top:8px">${s.soal.length} tantangan · ${d.selesai.includes(s.id) ? 'Sudah selesai (mode latihan)' : 'Belum selesai'}</p>`,
      tombol: [{ teks: 'Batal' }, { teks: '🚀 Mulai Misi', kelas: 'btn-primer', aksi: () => { location.href = `sektor.html?id=${s.id}`; } }]
    });
  });
}

function tampilCerita() {
  const d = Game.data();
  let i = 0;
  const m = UI.modal({
    judul: '📜 Transmisi Masuk…',
    isi: `<div class="dialog-cerita"><div class="mengambang">${robotSVG(d.skin, 110)}</div><div class="teks"><div class="nama-pembicara">BIT-X</div><div id="teks-cerita"></div></div></div>
          <div class="titik-slide" id="titik-cerita"></div>`,
    tombol: [{ teks: 'Lewati' }, { teks: 'Lanjut →', kelas: 'btn-primer', aksi: () => { i++; if (i < CERITA_PEMBUKA.length) { ketik(); return false; } } }],
    tutupLuar: false
  });
  let timer = null;
  function ketik() {
    const el = m.el.querySelector('#teks-cerita');
    const teks = CERITA_PEMBUKA[i];
    m.el.querySelector('#titik-cerita').innerHTML = CERITA_PEMBUKA.map((_, k) => `<span class="${k === i ? 'aktif' : ''}"></span>`).join('');
    const tombolLanjut = m.el.querySelectorAll('.aksi .btn')[1];
    tombolLanjut.textContent = i === CERITA_PEMBUKA.length - 1 ? '🚀 Ayo Mulai!' : 'Lanjut →';
    clearInterval(timer);
    let n = 0;
    el.textContent = '';
    timer = setInterval(() => { n += 2; el.textContent = teks.slice(0, n); if (n >= teks.length) clearInterval(timer); }, 25);
  }
  ketik();
  const dd = Game.data();
  dd.ceritaDilihat = true;
  Game.simpan(dd);
}

gambarPeta();
document.getElementById('btn-cerita').onclick = () => { Suara.klik(); tampilCerita(); };
if (!data.ceritaDilihat) setTimeout(tampilCerita, 300);
