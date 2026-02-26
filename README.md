# Wayland Arcane Quiz (Physics Grade 12)

Website kuis ala Quizizz bertema **magical Fairy Forest** untuk latihan fisika kelas 12.

## Fitur
- Multi-page: `index.html`, `quiz.html`, `result.html`
- Single-player realtime
- 20 soal random per sesi
- Timer 60 detik per soal
- Skor: +100 benar, 0 salah
- Pembahasan langsung setelah menjawab
- Review hasil lengkap di halaman result
- Tanpa database online (semua state di `localStorage`)

## Jalankan Lokal
Cukup buka `index.html` di browser modern.

Opsional jika ingin via local server:

```bash
npx serve .
```

## Deploy ke GitHub Pages
1. Buat repository GitHub baru.
2. Push seluruh isi folder ini ke branch `main`.
3. Buka `Settings` -> `Pages`.
4. Pada `Build and deployment`, pilih:
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`
5. Simpan, tunggu proses deploy selesai.
6. Website akan live di URL GitHub Pages repo Anda.

## Struktur Singkat
- `assets/js/config/questions.js`: bank soal
- `assets/js/core/quiz-engine.js`: aturan kuis
- `assets/js/core/storage.js`: persistence localStorage
- `assets/js/pages/*.js`: logic per halaman
- `assets/styles/*.css`: styling magical Fairy Forest
