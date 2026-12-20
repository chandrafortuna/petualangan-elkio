// Buat file suara narasi dengan Gemini TTS untuk kalimat di tools/vo-naskah.json yang belum punya file.
//   NODE_USE_ENV_PROXY=1 node tools/vo-gemini.mjs [--prio 1] [--limit 50] [--only id1,id2] [--voice Leda] [--model nama-model]
// Kunci API diambil dari env GEMINI_API_KEY; di sesi Claude Code cloud kunci disisipkan otomatis oleh proxy.
// Hasil: audio/vo/<ID>.mp3, lalu jalankan `node tools/vo.mjs build` untuk memperbarui js/vo.js.
import fs from 'fs';
import { spawnSync } from 'child_process';

const ROOT = new URL('..', import.meta.url).pathname;
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const PRIO = arg('prio') ? arg('prio').split(',').map(Number) : [1, 2, 3];
const LIMIT = +arg('limit', 1e9), ONLY = arg('only')?.split(','), VOICE = arg('voice', 'Leda'), CONC = +arg('conc', 2);
const MODELS = arg('model') ? [arg('model')] : ['gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-pro-preview-tts', 'gemini-2.5-flash-preview-tts'];
const KEY = process.env.GEMINI_API_KEY || 'dummy-key-diganti-proxy';

const STYLE = {
  narator: 'Bacakan dalam bahasa Indonesia baku dengan logat Indonesia yang netral, seperti kakak pendongeng yang ramah untuk anak SD. Suara hangat, ceria, dan tersenyum, tapi tidak berlebihan dan tidak seperti iklan. Tempo sedikit lebih lambat dari percakapan biasa, artikulasi jelas di setiap kata. Beri jeda singkat di setiap koma dan jeda lebih panjang di setiap titik. Kalimat seruan diucapkan dengan semangat yang mengajak.',
  tokoh: 'Bacakan dalam bahasa Indonesia baku dengan logat Indonesia yang netral, sebagai tokoh ramah yang sedang menyapa anak SD secara langsung: hangat, akrab seperti mengobrol, sedikit ekspresif. Tempo sedikit lambat dan jelas.',
  tk: 'Ucapkan dalam bahasa Indonesia seperti guru TK yang sabar dan manis, sedang mengajari anak membaca. Pelan, jelas, lembut, dan menyemangati. Pujian diucapkan dengan gembira; "coba lagi" diucapkan lembut, tidak kecewa.',
  huruf: 'Ucapkan dalam bahasa Indonesia seperti guru TK yang mengajari membaca. Sangat pelan dan sangat jelas. Ucapkan suku kata atau kata sebagai satu bunyi utuh, jangan dieja per huruf. Jangan menambahkan kata lain.',
  instruksi: 'Bacakan dalam bahasa Indonesia seperti kakak pembina yang memberi petunjuk permainan dengan semangat. Singkat, jelas, dan bersemangat.',
  soal: 'Bacakan dalam bahasa Indonesia seperti guru SD yang sedang bertanya dengan sabar di kelas. Tekankan kata kunci, akhiri dengan nada bertanya yang mengajak anak berpikir. Tempo sedang dan jelas.',
};

const groups = JSON.parse(fs.readFileSync(ROOT + 'tools/vo-naskah.json', 'utf8'));
const have = new Set(fs.readdirSync(ROOT + 'audio/vo').filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
let todo = [];
for (const p of PRIO) for (const g of groups.filter(x => x.prio === p)) for (const [id, text] of g.rows) if (!have.has(id) && (!ONLY || ONLY.includes(id))) todo.push({ id, text, style: g.style });
todo = todo.slice(0, LIMIT);
console.log(`akan dibuat: ${todo.length} file (voice ${VOICE})`);

const sleep = ms => new Promise(r => setTimeout(r, ms));
let model = null;
async function tts(item) {
  // suku kata / kata tunggal: tanda kutip supaya tidak dieja
  const short = item.style === 'huruf' && !/\s/.test(item.text);
  const prompt = `${STYLE[item.style]}\n\nBacakan ${short ? 'bunyi berikut, persis seperti tertulis' : 'teks berikut'}:\n${short ? '"' + item.text + '"' : item.text}`;
  for (let attempt = 0; attempt < 6; attempt++) {
    for (const m of model ? [model] : MODELS) {
      const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': KEY },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['AUDIO'], temperature: 0.7, speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: VOICE } } } } }),
      });
      const body = await r.text();
      if (r.status === 404 && !model) continue; // model belum tersedia, coba berikutnya
      if (r.status === 429) {
        const daily = /per.?day|PerDay|daily/i.test(body);
        if (daily) throw Object.assign(new Error('KUOTA_HARIAN'), { body });
        await sleep(15000 * (attempt + 1)); break;
      }
      if (r.status >= 500) { await sleep(5000 * (attempt + 1)); break; }
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { body: body.slice(0, 400) });
      const data = JSON.parse(body).candidates?.[0]?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
      if (!data) { await sleep(2000); break; }
      model ||= m;
      return Buffer.from(data, 'base64');
    }
  }
  throw new Error('gagal setelah beberapa percobaan');
}
function save(id, pcm) {
  const raw = `/tmp/vo-${id}.pcm`; fs.writeFileSync(raw, pcm);
  const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 's16le', '-ar', '24000', '-ac', '1', '-i', raw, '-af', 'silenceremove=start_periods=1:start_threshold=-50dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,areverse,loudnorm=I=-16:TP=-1.5', '-ac', '1', '-ar', '24000', '-b:a', '48k', ROOT + 'audio/vo/' + id + '.mp3']);
  fs.unlinkSync(raw);
  if (r.status !== 0) throw new Error('ffmpeg gagal');
  return pcm.length / 48000; // detik
}

const report = { ok: 0, fail: [], suspicious: [] };
let stop = false, idx = 0;
async function worker() {
  while (!stop && idx < todo.length) {
    const it = todo[idx++];
    try {
      const sec = save(it.id, await tts(it));
      // terlalu panjang untuk teksnya → kemungkinan instruksi ikut terbaca
      const max = 2.5 + it.text.length * 0.16;
      if (sec > max) report.suspicious.push(`${it.id} (${sec.toFixed(1)} dtk)`);
      report.ok++;
      if (report.ok % 20 === 0) console.log(`  ${report.ok}/${todo.length} selesai (model ${model})`);
    } catch (e) {
      if (e.message === 'KUOTA_HARIAN') { stop = true; console.log('Kuota harian habis. Lanjutkan besok, atau aktifkan billing.'); break; }
      report.fail.push(`${it.id}: ${e.message} ${e.body || ''}`.slice(0, 300));
      if (report.fail.length >= 5 && report.ok === 0) { stop = true; console.log('Berhenti: 5 kegagalan berturut-turut di awal.'); }
    }
  }
}
await Promise.all(Array.from({ length: CONC }, worker));
console.log(`selesai: ${report.ok} file, model ${model || '-'}`);
if (report.suspicious.length) console.log('perlu dicek (durasi terlalu panjang):\n  ' + report.suspicious.join('\n  '));
if (report.fail.length) console.log('gagal:\n  ' + report.fail.join('\n  '));
fs.writeFileSync('/tmp/vo-report.json', JSON.stringify(report, null, 1));
