# Petualangan Kaka El & Kio

Game petualangan 3D edukasi untuk anak SD (Three.js, tanpa build step).

## Menjalankan
Butuh server statis karena memakai ES modules:

```
cd petualangan
python3 -m http.server 8000
```
Lalu buka http://localhost:8000. Untuk hosting, unggah seluruh folder ke Netlify, Vercel, atau GitHub Pages.

## Struktur
- `index.html`, `style.css`: layar menu, HUD, dialog, panel misi
- `js/main.js`: renderer, kontrol (keyboard, joystick sentuh), kamera, alur game, simpanan (localStorage)
- `js/character.js`: model 3D prosedural Kaka El, Kio dan NPC, beserta animasinya
- `js/world.js`: pembangun dunia 3D tiap level (desa, hutan & sungai, pantai, lapangan 17-an)
- `js/levels.js`: data level, pos, NPC, dialog. **Ubah teks dan dialog di sini.**
- `js/questions.js`: bank soal per mapel dan tingkat, lengkap dengan penjelasan "kenapa" (`why`). **Tambah atau ubah soal di sini.**
- `js/missions.js`: 12 mini game
- `js/audio.js`: musik dan efek suara sintetis, narasi suara (speechSynthesis)
- `js/wardrobe.js`: barang Lemari Gaya (baju, topi, tas), harga, dan hitungan saldo koin. **Ubah harga atau tambah barang di sini.**
- `js/props.js`: benda-benda latar (tiang listrik, pohon pisang, bambu, warung, motor, kerbau, jukung, dermaga, bazar, dll) dan gunung di kejauhan
- `vendor/`: Three.js r187

Mode debug: tambahkan `?debug` di URL untuk membuka `window.__g` di konsol.
