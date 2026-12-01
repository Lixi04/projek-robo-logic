/* =========================================================
   sektor-engine.js — Mesin alur misi:
   Briefing → Materi → Soal (Polya 1–4) → Hasil
   ========================================================= */
const TAHAP_POLYA = [
  { id: 'pahami',     label: '1 · Pahami Masalah' },
  { id: 'rencana',    label: '2 · Rencanakan' },
  { id: 'laksanakan', label: '3 · Laksanakan' },
  { id: 'periksa',    label: '4 · Periksa Kembali' }
];

const Mesin = {
  sektor: null, idx: 0, tahap: null, energi: 100, salahTotal: 0, xpSesi: 0,
  latihan: false, percobaan: 0, petunjukDibuka: false,

  mulai() {
    const d = Game.wajibLogin();
    const id = parseInt(new URLSearchParams(location.search).get('id'), 10) || 1;
    this.sektor = SEKTOR.find(s => s.id === id);
    if (!this.sektor || id > d.sektorTerbuka) { location.href = 'peta.html'; return; }
    this.latihan = d.selesai.includes(id);
    document.title = `Sektor ${id}: ${this.sektor.nama} · ROBO-LOGIC`;
    UI.hud(document.getElementById('hud'), { kembali: 'peta.html', teksKembali: 'Peta' });
    this.panggung = document.getElementById('panggung');
    this.hudMisi = document.getElementById('hud-misi');
    if (this.sektor.boss) ModeBoss.pasang(document.getElementById('area-boss'), this.sektor.soal.length);
    this.tampilBriefing();
  },

  /* ---------- HUD misi ---------- */
  gambarHud() {
    const s = this.sektor;
    const n = s.soal.length;
    const polya = this.tahap ? `
      <div class="polya">${TAHAP_POLYA.map((t, i) => {
        const iAktif = TAHAP_POLYA.findIndex(x => x.id === this.tahap);
        return `<div class="polya-langkah ${i === iAktif ? 'aktif' : (i < iAktif ? 'lewat' : '')}">${t.label}</div>`;
      }).join('')}</div>` : '';
    this.hudMisi.innerHTML = `
      <div class="hud-misi">
        <div>
          <div class="subjudul">Sektor ${s.id} · ${esc(s.pilar)}</div>
          <h3 style="margin:2px 0 0">${s.ikon} ${esc(s.nama)}</h3>
        </div>
        <div>
          <div class="label-kecil" style="margin:0 0 6px">🔋 Energi BIT-X · ${this.energi}%</div>
          <div class="bar-energi ${this.energi <= 30 ? 'rendah' : ''}"><div style="width:${this.energi}%"></div></div>
        </div>
        <div style="text-align:right">
          <div class="label-kecil" style="margin:0 0 6px">${this.selesai ? 'Selesai ✔' : this.tahap ? `Soal ${this.idx + 1}/${n}` : 'Persiapan'} · +${this.xpSesi} XP</div>
          <div class="progres-soal">${s.soal.map((_, i) => `<span class="${this.selesai ? 'lewat' : this.tahap && i === this.idx ? 'aktif' : (this.tahap && i < this.idx ? 'lewat' : '')}"></span>`).join('')}</div>
        </div>
      </div>
      ${polya}
      ${this.latihan ? '<div class="redup" style="margin-top:8px;font-size:.82rem">🔁 Mode latihan: sektor ini sudah pernah diselesaikan, jadi XP tidak bertambah. Bintang terbaik tetap tersimpan.</div>' : ''}`;
  },

  /* ---------- Briefing ---------- */
  tampilBriefing() {
    this.tahap = null; this.gambarHud();
    const d = Game.data();
    this.panggung.innerHTML = `
      <div class="menu-tata naik-muncul">
        <div class="menu-robot">
          <div class="balon">${esc(this.sektor.briefing)}</div>
          <div class="mengambang">${robotSVG(d.skin, 150)}</div>
        </div>
        <div>
          <div class="subjudul">Briefing Misi</div>
          <h2 style="margin-top:6px">${this.sektor.ikon} ${esc(this.sektor.nama)}</h2>
          <p>Pilar berpikir komputasional: <b>${esc(this.sektor.pilar)}</b></p>
          <p class="redup" style="margin-top:8px">Jumlah tantangan: ${this.sektor.soal.length}. Setiap tantangan dikerjakan dengan 4 tahap pemecahan masalah: pahami → rencanakan → laksanakan → periksa kembali.</p>
          <div class="aksi" style="justify-content:flex-start">
            <button class="btn btn-primer btn-besar" id="ke-materi">📘 Pelajari Materi</button>
            <button class="btn" id="lewati">Langsung ke Tantangan</button>
          </div>
        </div>
      </div>`;
    this.panggung.querySelector('#ke-materi').onclick = () => { Suara.klik(); this.tampilMateri(0); };
    this.panggung.querySelector('#lewati').onclick = () => { Suara.klik(); this.mulaiSoal(0); };
  },

  /* ---------- Materi ---------- */
  tampilMateri(i) {
    const m = this.sektor.materi;
    const slide = m[i];
    this.panggung.innerHTML = `
      <div class="materi-slide naik-muncul">
        <div class="subjudul">Materi ${i + 1}/${m.length}</div>
        <h2 style="margin-top:6px">${esc(slide.judul)}</h2>
        <div class="konten">${slide.isi}</div>
        ${slide.contoh ? `<div class="contoh">${slide.contoh}</div>` : ''}
      </div>
      <div class="titik-slide">${m.map((_, k) => `<span class="${k === i ? 'aktif' : ''}"></span>`).join('')}</div>
      <div class="aksi aksi-antara">
        <button class="btn" id="sebelum">${i === 0 ? '← Briefing' : '← Sebelumnya'}</button>
        <button class="btn btn-primer" id="lanjut">${i === m.length - 1 ? '🚀 Mulai Tantangan' : 'Berikutnya →'}</button>
      </div>`;
    this.panggung.querySelector('#sebelum').onclick = () => { Suara.klik(); i === 0 ? this.tampilBriefing() : this.tampilMateri(i - 1); };
    this.panggung.querySelector('#lanjut').onclick = () => { Suara.klik(); i === m.length - 1 ? this.mulaiSoal(0) : this.tampilMateri(i + 1); };
  },

  /* ---------- Soal ---------- */
  mulaiSoal(i) {
    this.idx = i; this.tahap = 'pahami'; this.percobaan = 0; this.petunjukDibuka = false;
    this.gambarSoal();
  },

  soalAktif() { return this.sektor.soal[this.idx]; },

  gambarSoal() {
    this.gambarHud();
    const q = this.soalAktif();
    const d = Game.data();
    const biaya = this.latihan ? '' : ` (−${ATURAN_XP.biayaPetunjuk} XP)`;
    this.panggung.innerHTML = `
      <div class="naik-muncul">
        <div class="aksi aksi-antara" style="margin:0 0 12px;align-items:center">
          <h2 style="margin:0">${esc(q.judul)}${q.pilar ? ` <span class="chip" style="font-size:.7rem">${esc(q.pilar)}</span>` : ''}</h2>
          ${this.tahap === 'laksanakan' ? `<button class="btn" id="btn-petunjuk">💡 Petunjuk${biaya}</button>` : ''}
        </div>
        <div class="kartu-cerita"><div class="mini-robot">${robotSVG(d.skin, 60)}</div><p>${esc(q.cerita)}</p></div>
        <div id="isi-tahap"></div>
        <div id="area-petunjuk"></div>
        <div id="area-debug"></div>
      </div>`;
    const isi = this.panggung.querySelector('#isi-tahap');

    if (this.tahap === 'pahami' || this.tahap === 'rencana') this.gambarPG(isi, q[this.tahap]);
    else if (this.tahap === 'laksanakan') {
      const mek = Mekanik[q.laksanakan.tipe];
      mek.render(isi, q.laksanakan, (benar, pesan) => this.hasilLaksana(benar, pesan));
      this.panggung.querySelector('#btn-petunjuk').onclick = () => this.bukaPetunjuk();
      if (this.petunjukDibuka) this.tampilPetunjuk();
    }
    else if (this.tahap === 'periksa') this.gambarPeriksa(isi, q);
  },

  gambarPG(el, p) {
    const huruf = 'ABCD';
    el.innerHTML = `
      <div class="pertanyaan">${esc(p.tanya)}</div>
      <div class="opsi-wrap">${p.opsi.map((o, i) => `<button class="opsi" data-i="${i}"><span class="huruf">${huruf[i]}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
    el.querySelectorAll('.opsi').forEach(b => b.onclick = () => {
      this.percobaan++;
      const i = +b.dataset.i;
      if (i === p.benar) {
        b.classList.add('benar');
        el.querySelectorAll('.opsi').forEach(x => x.disabled = true);
        Suara.benar();
        this.catatTahap(true);
        if (this.percobaan === 1) this.beriXP(ATURAN_XP[this.tahap]);
        setTimeout(() => this.lanjutTahap(), 750);
      } else {
        b.classList.add('salah', 'getar'); b.disabled = true;
        Suara.salah();
        this.catatTahap(false);
        UI.toast('Belum tepat. Baca lagi cerita misinya.', 'gagal');
        this.kurangiEnergi(ATURAN_ENERGI.salahPilihan);
      }
    });
  },

  hasilLaksana(benar, pesan) {
    this.percobaan++;
    const debug = this.panggung.querySelector('#area-debug');
    if (benar) {
      Suara.benar();
      this.catatTahap(true);
      this.beriXP(ATURAN_XP.laksanakan + (this.percobaan === 1 ? ATURAN_XP.bonusSekali : 0));
      if (this.sektor.boss) ModeBoss.perbarui(this.idx + 1);
      if (debug) debug.innerHTML = '';
      setTimeout(() => this.lanjutTahap(), 900);
    } else {
      Suara.salah();
      this.catatTahap(false);
      if (debug) debug.innerHTML = `<div class="debug naik-muncul"><b>🔧 DEBUG MODE</b><p style="margin-top:6px">${pesan || 'Solusi belum tepat. Coba periksa kembali.'}</p></div>`;
      this.kurangiEnergi(ATURAN_ENERGI.salahLaksana);
    }
  },

  gambarPeriksa(el, q) {
    const terakhir = this.idx === this.sektor.soal.length - 1;
    el.innerHTML = `
      <div class="sukses-box pop">
        <h3 style="color:var(--hijau)">✅ Misi berhasil!</h3>
        <p>${esc(q.periksa)}</p>
      </div>
      <div class="panel" style="margin-top:14px">
        <div class="label-kecil" style="margin-top:0">🔁 Periksa kembali (refleksi)</div>
        <ul class="konten" style="padding-left:20px">
          <li>Apakah solusimu sudah benar di percobaan pertama? Jika belum, bagian mana yang membuatmu keliru?</li>
          <li>Adakah cara lain yang lebih cepat atau lebih efisien untuk menyelesaikan misi ini?</li>
          <li>Di mana kamu bisa memakai cara berpikir yang sama dalam kehidupan sehari-hari?</li>
        </ul>
      </div>
      <div class="aksi"><button class="btn btn-primer btn-besar" id="lanjut-soal">${terakhir ? '🏁 Lihat Hasil Sektor' : 'Tantangan Berikutnya →'}</button></div>`;
    el.querySelector('#lanjut-soal').onclick = () => {
      Suara.klik();
      terakhir ? this.tampilHasil() : this.mulaiSoal(this.idx + 1);
    };
  },

  lanjutTahap() {
    const urutan = TAHAP_POLYA.map(t => t.id);
    this.tahap = urutan[urutan.indexOf(this.tahap) + 1];
    this.percobaan = 0;
    this.gambarSoal();
  },

  /* ---------- Petunjuk ---------- */
  bukaPetunjuk() {
    if (this.petunjukDibuka) return;
    const buka = () => {
      this.petunjukDibuka = true;
      if (!this.latihan) { Game.tambahXP(-ATURAN_XP.biayaPetunjuk); this.xpSesi -= ATURAN_XP.biayaPetunjuk; UI.perbaruiXP(); this.gambarHud(); }
      Game.catat({ sektor: this.sektor.id, soal: this.idx + 1, tahap: 'petunjuk', benar: '', percobaan: this.percobaan });
      this.tampilPetunjuk();
    };
    if (this.latihan) buka();
    else UI.konfirmasi('💡 Buka petunjuk?', `<p>Membuka petunjuk akan mengurangi <b>${ATURAN_XP.biayaPetunjuk} XP</b>.</p>`, buka, 'Buka');
  },
  tampilPetunjuk() {
    const el = this.panggung.querySelector('#area-petunjuk');
    if (el) el.innerHTML = `<div class="petunjuk-box naik-muncul">💡 <b>Petunjuk:</b> ${esc(this.soalAktif().petunjuk)}</div>`;
    const b = this.panggung.querySelector('#btn-petunjuk');
    if (b) b.disabled = true;
  },

  /* ---------- Energi, XP, catatan ---------- */
  kurangiEnergi(n) {
    this.salahTotal++;
    this.energi = Math.max(0, this.energi - n);
    this.gambarHud();
    if (this.energi <= 0) {
      setTimeout(() => {
        UI.modal({
          judul: '🪫 Baterai BIT-X Habis!',
          isi: `<p>BIT-X kehabisan energi karena terlalu banyak kesalahan. Tenang, baterai akan diisi ulang dan kamu mengulang tantangan ini dari tahap 1.</p><p class="redup" style="margin-top:8px">Tips: baca cerita dengan teliti dan gunakan petunjuk bila perlu.</p>`,
          tombol: [{ teks: '🔋 Isi Ulang & Coba Lagi', kelas: 'btn-primer', aksi: () => { this.energi = 100; this.mulaiSoal(this.idx); } }],
          tutupLuar: false
        });
      }, 500);
    }
  },

  beriXP(n) {
    if (this.latihan || n <= 0) return;
    this.xpSesi += n;
    Game.tambahXP(n);
    UI.perbaruiXP();
    UI.toast(`⚡ +${n} XP`, 'sukses');
    this.gambarHud();
  },

  catatTahap(benar) {
    Game.catat({ sektor: this.sektor.id, soal: this.idx + 1, tahap: this.tahap, benar, percobaan: this.percobaan });
  },

  /* ---------- Hasil ---------- */
  tampilHasil() {
    this.tahap = null;
    const bintang = Game.hitungBintang(this.salahTotal);
    const sudahSebelumnya = this.latihan;
    const { badgeBaru, bonus } = Game.selesaiSektor(this.sektor.id, bintang);
    Game.catat({ sektor: this.sektor.id, soal: '-', tahap: 'selesai_sektor', benar: true, percobaan: this.salahTotal });
    if (bonus) this.xpSesi += bonus;
    this.selesai = true;
    UI.hud(document.getElementById('hud'), { kembali: 'peta.html', teksKembali: 'Peta' });
    this.gambarHud();
    Suara.naik();

    const tamat = this.sektor.boss;
    const idBerikut = this.sektor.id + 1;
    this.panggung.innerHTML = `
      <div class="hasil naik-muncul">
        <div class="subjudul">${tamat ? 'Misi Utama Selesai' : 'Sektor Dipulihkan'}</div>
        <h2 style="margin-top:6px">${tamat ? '🎉 NEO-BUMIGORA SELAMAT! 🎉' : `${this.sektor.ikon} ${esc(this.sektor.nama)} kembali normal!`}</h2>
        <div class="bintang-besar">${[1, 2, 3].map(k => `<span class="${k <= bintang ? '' : 'mati'}">⭐</span>`).join('')}</div>
        ${badgeBaru ? `<div class="badge-baru pop"><div style="font-size:2.6rem">${badgeBaru.ikon}</div><div style="font-family:var(--font-judul)">Badge baru: ${esc(badgeBaru.nama)}</div></div>` : ''}
        <div class="statistik">
          <div class="stat"><div class="angka">+${this.xpSesi}</div><div class="ket">XP didapat${bonus ? ` (termasuk bonus ${bonus})` : ''}</div></div>
          <div class="stat"><div class="angka">${this.salahTotal}</div><div class="ket">Kesalahan</div></div>
          <div class="stat"><div class="angka">${this.energi}%</div><div class="ket">Sisa energi</div></div>
        </div>
        ${tamat ? `<p style="max-width:560px;margin:0 auto 10px">${robotSVG(Game.data().skin, 90)}<br>"Terima kasih, Engineer! Berkat kemampuan berpikir komputasionalmu, VIRUS-Z hancur dan seluruh kota kembali hidup. Kamu adalah pahlawan Neo-Bumigora!" · BIT-X</p>` : ''}
        ${!tamat && !sudahSebelumnya ? `<p class="redup">🔓 Sektor ${idBerikut} sekarang terbuka!</p>` : ''}
        <div class="aksi" style="justify-content:center">
          <button class="btn" id="ulang">↺ Ulangi Sektor</button>
          <a class="btn btn-primer btn-besar" href="peta.html">🗺️ Kembali ke Peta</a>
        </div>
      </div>`;
    this.panggung.querySelector('#ulang').onclick = () => location.reload();
  }
};

document.addEventListener('DOMContentLoaded', () => Mesin.mulai());
