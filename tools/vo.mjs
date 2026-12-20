// Pengisi suara (voice over) untuk narasi game.
//   node tools/vo.mjs import <folder-wav>  : ubah <ID>.wav menjadi audio/vo/<ID>.mp3, lalu perbarui js/vo.js
//   node tools/vo.mjs import-order <folder> <B01,B02|all> [--dry] [--skip=ID,..] [--redo=ID,..] [--ids=ID,..] : file AI Studio (nama acak) dicocokkan menurut urutan unduh
//   node tools/vo.mjs build                : perbarui js/vo.js dari file yang ada di audio/vo/
// Game memutar file suara bila kalimatnya punya file; bila belum, memakai suara HP.
import fs from 'fs';
import { spawnSync } from 'child_process';
const ROOT = new URL('..', import.meta.url).pathname;
const groups = JSON.parse(fs.readFileSync(ROOT + 'tools/vo-naskah.json', 'utf8'));
const rows = groups.flatMap(g => g.rows);
const ids = new Map(rows.map(([id, t]) => [id, t]));
const key = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const [cmd, dir] = process.argv.slice(2);
if (cmd === 'import') {
  let ok = 0; const bad = [];
  for (const f of fs.readdirSync(dir)) {
    const m = f.match(/^(.+)\.(wav|mp3|m4a|ogg)$/i); if (!m) continue;
    if (!ids.has(m[1])) { bad.push(f); continue; }
    const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', dir + '/' + f, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '48k', ROOT + 'audio/vo/' + m[1] + '.mp3']);
    if (r.status === 0) ok++; else bad.push(f + ' (gagal dikonversi)');
  }
  console.log(`diimpor: ${ok}`); if (bad.length) console.log('nama file tidak dikenal:\n  ' + bad.join('\n  '));
}
// import-order: file dari AI Studio (nama acak), diurutkan menurut waktu unduh, dicocokkan ke ID batch.
// Pencocokan memakai DP berdasarkan perkiraan durasi, jadi baris yang terlewat atau file dobel tetap terdeteksi.
if (cmd === 'import-order') {
  const batches = JSON.parse(fs.readFileSync(ROOT + 'tools/vo-batches.json', 'utf8'));
  const want = (process.argv[4] || 'all') === 'all' ? Object.keys(batches) : process.argv[4].split(',');
  // --skip=ID,ID : baris yang dilewati Claude browser (tidak ada file). --redo=ID,ID : baris yang diunduh ulang langsung (2 file, yang terakhir dipakai).
  const opt = k => (process.argv.find(a => a.startsWith(`--${k}=`)) || '').slice(k.length + 3).split(',').filter(Boolean);
  const skip = new Set(opt('skip')), redo = new Set(opt('redo'));
  const only = opt('ids'); // --ids=A,B : hanya kalimat ini, sesuai urutan (untuk batch yang baru dikerjakan sebagian)
  const exp = (only.length ? only : want.flatMap(b => batches[b] || [])).filter(id => !fs.existsSync(ROOT + 'audio/vo/' + id + '.mp3') && !skip.has(id))
    .flatMap(id => redo.has(id) ? [id, id] : [id]);
  const files = fs.readdirSync(dir).filter(f => /\.(wav|mp3|m4a|ogg)$/i.test(f)).map(f => ({ f, t: fs.statSync(dir + '/' + f).mtimeMs }))
    .sort((a, b) => a.t - b.t || a.f.localeCompare(b.f, 'en', { numeric: true }));
  const dur = f => +spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', dir + '/' + f]).stdout.toString().trim() || 0;
  files.forEach(x => x.d = dur(x.f));
  const est = id => 0.5 + ids.get(id).length * 0.08;
  // DP: cocokkan urutan file ke urutan ID (boleh melewatkan ID atau file)
  const n = files.length, m = exp.length, SKIP = 1.2, INF = 1e9;
  const D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1).fill(INF)), B = Array.from({ length: n + 1 }, () => new Int8Array(m + 1));
  D[0][0] = 0;
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
    if (D[i][j] >= INF) continue;
    if (i < n && j < m) { const c = D[i][j] + Math.abs(Math.log((files[i].d + 0.3) / (est(exp[j]) + 0.3))); if (c < D[i + 1][j + 1]) { D[i + 1][j + 1] = c; B[i + 1][j + 1] = 1; } }
    if (j < m && D[i][j] + SKIP < D[i][j + 1]) { D[i][j + 1] = D[i][j] + SKIP; B[i][j + 1] = 2; } // ID terlewat
    if (i < n && D[i][j] + SKIP < D[i + 1][j]) { D[i + 1][j] = D[i][j] + SKIP; B[i + 1][j] = 3; } // file lebih
  }
  const pairs = [], missed = [], extra = []; let i = n, j = m;
  while (i > 0 || j > 0) { const b = B[i][j]; if (b === 1) { pairs.unshift([files[i - 1], exp[j - 1]]); i--; j--; } else if (b === 2) { missed.unshift(exp[j - 1]); j--; } else { extra.unshift(files[i - 1].f); i--; } }
  const odd = pairs.filter(([x, id]) => Math.abs(Math.log((x.d + 0.3) / (est(id) + 0.3))) > 0.9);
  console.log(`file: ${n}, ID yang ditunggu: ${m}, cocok: ${pairs.length}`);
  if (missed.length) console.log('ID belum ada filenya:', missed.join(', '));
  if (extra.length) console.log('file tidak terpakai:', extra.join(', '));
  if (odd.length) console.log('durasi janggal (cek manual):\n  ' + odd.map(([x, id]) => `${id} ← ${x.f} (${x.d.toFixed(1)} dtk, perkiraan ${est(id).toFixed(1)})`).join('\n  '));
  if (n !== m) console.log(`PERINGATAN: jumlah file (${n}) tidak sama dengan yang ditunggu (${m}). Cek laporan Claude browser untuk baris yang dilewati atau diulang.`);
  if (process.argv.includes('--dry')) { pairs.forEach(([x, id], k) => console.log(`  ${String(k + 1).padStart(3)}. ${id.padEnd(22)} ${x.d.toFixed(1).padStart(5)} dtk (perkiraan ${est(id).toFixed(1)})  ${x.f}`)); process.exit(0); }
  for (const [x, id] of pairs) spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', dir + '/' + x.f, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '48k', ROOT + 'audio/vo/' + id + '.mp3']);
  console.log(`diimpor: ${pairs.length}`);
}
if (cmd === 'import' || cmd === 'import-order' || cmd === 'build') {
  const have = new Set(fs.readdirSync(ROOT + 'audio/vo').filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
  const map = {}; for (const [id, t] of rows) if (have.has(id)) map[key(t)] = id;
  fs.writeFileSync(ROOT + 'js/vo.js', '// Dibuat otomatis oleh tools/vo.mjs: kunci teks → file audio/vo/<id>.mp3\nexport const VO = ' + JSON.stringify(map, null, 0) + ';\n');
  console.log(`js/vo.js: ${Object.keys(map).length} dari ${rows.length} kalimat sudah bersuara`);
} else console.log('pakai: node tools/vo.mjs import <folder> | import-order <folder> <B01,B02|all> [--dry] | build');
