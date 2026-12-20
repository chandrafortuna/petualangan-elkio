// Pengisi suara (voice over) untuk narasi game.
//   node tools/vo.mjs import <folder-wav>  : ubah <ID>.wav menjadi audio/vo/<ID>.mp3, lalu perbarui js/vo.js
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
if (cmd === 'import' || cmd === 'build') {
  const have = new Set(fs.readdirSync(ROOT + 'audio/vo').filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
  const map = {}; for (const [id, t] of rows) if (have.has(id)) map[key(t)] = id;
  fs.writeFileSync(ROOT + 'js/vo.js', '// Dibuat otomatis oleh tools/vo.mjs: kunci teks → file audio/vo/<id>.mp3\nexport const VO = ' + JSON.stringify(map, null, 0) + ';\n');
  console.log(`js/vo.js: ${Object.keys(map).length} dari ${rows.length} kalimat sudah bersuara`);
} else if (cmd !== 'import') console.log('pakai: node tools/vo.mjs import <folder> | build');
