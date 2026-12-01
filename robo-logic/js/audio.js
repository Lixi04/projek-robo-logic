/* =========================================================
   audio.js — Efek suara sintetis (Web Audio API, tanpa file)
   Bisa diganti dengan file .mp3 di folder assets/audio bila mau.
   ========================================================= */
const Suara = {
  ctx: null,
  aktif() { return Storage.setelan().suara !== false; },
  toggle() { const s = Storage.setelan(); s.suara = !this.aktif(); Storage.simpanSetelan(s); return s.suara; },

  nada(frek, durasi = 0.12, tipe = 'sine', volume = 0.07, jeda = 0) {
    if (!this.aktif()) return;
    try {
      if (!this.ctx) this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const t = this.ctx.currentTime + jeda;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = tipe;
      osc.frequency.setValueAtTime(frek, t);
      gain.gain.setValueAtTime(volume, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + durasi);
      osc.connect(gain).connect(this.ctx.destination);
      osc.start(t);
      osc.stop(t + durasi + 0.02);
    } catch (e) { /* perangkat tanpa audio */ }
  },

  klik()  { this.nada(880, 0.05, 'square', 0.03); },
  benar() { this.nada(660, 0.1, 'triangle'); this.nada(990, 0.16, 'triangle', 0.07, 0.1); },
  salah() { this.nada(220, 0.2, 'sawtooth', 0.05); this.nada(160, 0.25, 'sawtooth', 0.05, 0.12); },
  gerak() { this.nada(520, 0.06, 'square', 0.025); },
  naik()  { [523, 659, 784, 1046].forEach((f, i) => this.nada(f, 0.18, 'triangle', 0.07, i * 0.12)); }
};
