/* =========================================================
   robot.js — Karakter BIT-X (SVG) & daftar skin garasi
   ========================================================= */
const SKINS = [
  { id: 'default', nama: 'BIT-X Original', syaratXP: 0,   badan: '#1E2A4A', aksen: '#00E5FF', mata: '#00E5FF' },
  { id: 'ungu',    nama: 'Neon Violet',    syaratXP: 50,  badan: '#2A1E4A', aksen: '#7C4DFF', mata: '#E040FB' },
  { id: 'toxic',   nama: 'Toxic Green',    syaratXP: 120, badan: '#12301F', aksen: '#00E676', mata: '#B2FF59' },
  { id: 'emas',    nama: 'Golden Core',    syaratXP: 200, badan: '#3A2E10', aksen: '#FFD600', mata: '#FFAB00' },
  { id: 'stealth', nama: 'Stealth Ops',    syaratXP: 300, badan: '#111111', aksen: '#FF1744', mata: '#FF1744' }
];

function ambilSkin(id) { return SKINS.find(s => s.id === id) || SKINS[0]; }

/* Robot tampak depan (menu, cerita, garasi) */
function robotSVG(skinId = 'default', ukuran = 160) {
  const s = ambilSkin(skinId);
  return `
  <svg class="robot-svg" viewBox="0 0 120 140" width="${ukuran}" height="${ukuran * 140 / 120}" aria-label="Robot BIT-X" role="img">
    <line x1="60" y1="9" x2="60" y2="22" stroke="${s.aksen}" stroke-width="3" stroke-linecap="round"/>
    <circle class="antena" cx="60" cy="7" r="5" fill="${s.mata}"/>
    <rect x="28" y="22" width="64" height="44" rx="14" fill="${s.badan}" stroke="${s.aksen}" stroke-width="3"/>
    <rect x="36" y="31" width="48" height="24" rx="10" fill="#05080F"/>
    <circle class="mata" cx="50" cy="43" r="5" fill="${s.mata}"/>
    <circle class="mata" cx="70" cy="43" r="5" fill="${s.mata}"/>
    <rect x="22" y="38" width="6" height="12" rx="2" fill="${s.aksen}"/>
    <rect x="92" y="38" width="6" height="12" rx="2" fill="${s.aksen}"/>
    <rect x="51" y="66" width="18" height="6" fill="${s.aksen}"/>
    <rect x="24" y="72" width="72" height="46" rx="12" fill="${s.badan}" stroke="${s.aksen}" stroke-width="3"/>
    <circle class="inti" cx="60" cy="93" r="9" fill="none" stroke="${s.mata}" stroke-width="3" style="color:${s.mata}"/>
    <circle cx="60" cy="93" r="3.5" fill="${s.mata}"/>
    <line x1="34" y1="82" x2="46" y2="82" stroke="${s.aksen}" stroke-width="2" opacity=".6"/>
    <line x1="74" y1="82" x2="86" y2="82" stroke="${s.aksen}" stroke-width="2" opacity=".6"/>
    <rect x="7" y="77" width="13" height="32" rx="6" fill="${s.badan}" stroke="${s.aksen}" stroke-width="3"/>
    <rect x="100" y="77" width="13" height="32" rx="6" fill="${s.badan}" stroke="${s.aksen}" stroke-width="3"/>
    <rect x="32" y="118" width="20" height="15" rx="5" fill="${s.badan}" stroke="${s.aksen}" stroke-width="3"/>
    <rect x="68" y="118" width="20" height="15" rx="5" fill="${s.badan}" stroke="${s.aksen}" stroke-width="3"/>
  </svg>`;
}

/* Robot tampak atas (papan grid algoritma). Segitiga = arah hadap. */
function robotAtasSVG(skinId = 'default') {
  const s = ambilSkin(skinId);
  return `
  <svg viewBox="0 0 100 100" width="100%" height="100%" aria-label="BIT-X">
    <circle cx="50" cy="50" r="40" fill="${s.badan}" stroke="${s.aksen}" stroke-width="6"/>
    <circle cx="50" cy="56" r="12" fill="none" stroke="${s.mata}" stroke-width="4"/>
    <polygon points="50,8 64,32 36,32" fill="${s.mata}"/>
  </svg>`;
}
