// Lemari Gaya: barang yang bisa dibeli dengan koin. Tampilan disimpan per profil anak.
export const SLOTS = [
  { id: 'shirt', name: 'Baju' },
  { id: 'hat', name: 'Topi' },
  { id: 'bag', name: 'Tas' },
];

export const ITEMS = [
  { id: 'shirt-asli', slot: 'shirt', name: 'Baju andalan', price: 0, look: {} },
  { id: 'shirt-kuning', slot: 'shirt', name: 'Kuning Ceria', price: 5, look: { shirt: '#ffd23f', shirtPattern: 'stripe', shirtAccent: '#ffffff' }, sw: ['#ffd23f', '#ffffff'] },
  { id: 'shirt-hijau', slot: 'shirt', name: 'Hijau Bintang', price: 6, look: { shirt: '#3cb44b', shirtPattern: 'star', shirtAccent: '#ffffff' }, sw: ['#3cb44b', '#ffffff'] },
  { id: 'shirt-mp', slot: 'shirt', name: 'Merah Putih', price: 8, look: { shirt: '#ffffff', shirtPattern: 'mp', shirtAccent: '#e63b2e' }, sw: ['#e63b2e', '#ffffff'] },
  { id: 'shirt-pramuka', slot: 'shirt', name: 'Seragam Pramuka', price: 8, look: { shirt: '#9a8a56', shirtPattern: 'pramuka', shirtAccent: '#c62828' }, sw: ['#9a8a56', '#c62828'] },
  { id: 'shirt-batik', slot: 'shirt', name: 'Batik Biru', price: 10, look: { shirt: '#1f4e8c', shirtPattern: 'batik', shirtAccent: '#f3c34f' }, sw: ['#1f4e8c', '#f3c34f'] },
  { id: 'hat-asli', slot: 'hat', name: 'Topi andalan', price: 0, look: {} },
  { id: 'hat-krem', slot: 'hat', name: 'Krem', price: 4, look: { hatColor: '#efe2bd' }, sw: ['#efe2bd'] },
  { id: 'hat-hijau', slot: 'hat', name: 'Hijau Hutan', price: 4, look: { hatColor: '#5f8a45' }, sw: ['#5f8a45'] },
  { id: 'hat-biru', slot: 'hat', name: 'Biru Laut', price: 5, look: { hatColor: '#4a86c8' }, sw: ['#4a86c8'] },
  { id: 'hat-merah', slot: 'hat', name: 'Merah Berani', price: 6, look: { hatColor: '#d0473c' }, sw: ['#d0473c'] },
  { id: 'bag-asli', slot: 'bag', name: 'Tas andalan', price: 0, look: {} },
  { id: 'bag-kuning', slot: 'bag', name: 'Kuning', price: 4, look: { bagColor: '#f2b632' }, sw: ['#f2b632'] },
  { id: 'bag-biru', slot: 'bag', name: 'Biru', price: 4, look: { bagColor: '#2e6fc4' }, sw: ['#2e6fc4'] },
  { id: 'bag-hijau', slot: 'bag', name: 'Hijau', price: 4, look: { bagColor: '#3a9a4a' }, sw: ['#3a9a4a'] },
  { id: 'bag-ungu', slot: 'bag', name: 'Ungu', price: 5, look: { bagColor: '#7b3fa0' }, sw: ['#7b3fa0'] },
];
export const item = id => ITEMS.find(i => i.id === id);
export const DEFAULT_LOOK = { shirt: 'shirt-asli', hat: 'hat-asli', bag: 'bag-asli' };

/** gabungkan data pahlawan dengan barang yang sedang dipakai */
export function lookOpts(base, look = {}) {
  const o = { ...base };
  for (const s of SLOTS) { const it = item((look || {})[s.id]); if (it) Object.assign(o, it.look); }
  return o;
}
/** warna asli untuk contoh warna "andalan" */
export function baseSwatch(base, slot) {
  if (slot === 'shirt') return [base.shirt, base.shirtAccent || base.shirt];
  if (slot === 'hat') return [base.hat === 'caping' ? '#d9b46a' : base.hatColor || '#9c8a5a'];
  return [base.bagColor || '#7a4a26'];
}
// 2 koin untuk setiap bintang + koin yang dikumpulkan di peta − yang sudah dibelanjakan
export const STAR_COIN = 2;
export function balance(p) {
  const got = Object.values(p.coins || {}).reduce((a, b) => a + b.length, 0);
  const st = Object.values(p.stars || {}).reduce((a, b) => a + b, 0);
  return got + st * STAR_COIN + (p.fed || []).length + (p.huntDone || []).length * 3 - (p.spent || 0);
}
