# English Dojo

Web app statis untuk belajar bahasa Inggris kerja (developer IT) dari A1 menuju B1 dan B2: tes penempatan, sesi empat untai, kartu Leitner, mendengar dengan TTS, menulis, shadowing, simulasi wawancara, dan kemajuan berbasis can-do CEFR. Tanpa akun, tanpa server, tanpa pelacakan. Data tersimpan di browser (localStorage `english.v1`).

> **Penting:** isi tes penempatan dan Unit 1 sampai 3 adalah **draf** yang ditulis tanpa pemeriksaan pengajar manusia. Periksa kewajaran bahasa, tingkat kesulitan, dan kunci jawaban sebelum dipakai luas. Setiap unit diberi tanda `draft: true`, dan aplikasi menampilkan catatan draf.

## Cara membuka

1. **Langsung dari berkas:** buka `index.html` dengan dobel klik (alamat `file://`). Semua fitur jalan, termasuk TTS. Di Chrome dan Edge, mikrofon juga bisa dipakai dari `file://`; di browser lain mungkin tidak.
2. **Live Server (VS Code) atau server lokal lain:** klik kanan `index.html` lalu *Open with Live Server*, atau jalankan `python3 -m http.server 5500` di folder ini lalu buka `http://127.0.0.1:5500/`. Mikrofon dan pengenalan suara membutuhkan `localhost` atau `https`.
3. **Publikasi:** unggah seluruh folder ke hosting statis mana pun (misalnya GitHub Pages). Tidak perlu build.

Data tersimpan **per alamat (origin)**. `file://`, `http://127.0.0.1:5500`, dan alamat hosting memakai penyimpanan berbeda. Buka selalu dengan cara yang sama, atau pindahkan data lewat Pengaturan, Ekspor, lalu Impor.

## Alur pemain baru

Beranda pemain baru (belum ada hasil tes, belum melewati tes, belum ada sesi selesai) menampilkan kartu "Mulai dengan tes penempatan" dengan tombol "Mulai tes" dan "Lewati, mulai dari Unit 1". Setelah tes selesai atau dilewati, kartu berganti menjadi "Langkah berikutnya". Tes bisa diulang dari halaman Kemajuan atau Pengaturan; hasil lama diganti hanya bila tes baru diselesaikan.

## Struktur

```
index.html            satu halaman, semua skrip dimuat dengan <script> biasa (bukan module, bukan fetch)
css/style.css         gaya (tema terang, kontras AA, target sentuh 44px+)
js/core.js            namespace Dojo, utilitas, teks antarmuka (i18n)
js/storage.js         localStorage "english.v1" dengan try/catch, ekspor/impor
js/content.js         registri konten (addUnit, setPlacement)
js/tts.js, speech.js  suara sintetis, mikrofon (rekaman hanya di memori), pengenalan suara opsional
js/leitner.js         kartu Leitner 3 kotak (1, 3, 7 hari)
js/ui.js              komponen: pilihan ganda, isian, pemutar audio, transkrip terkunci
js/steps/*.js         jenis langkah sesi
js/views/*.js         layar: beranda, tes penempatan, sesi, kartu, penilaian, kemajuan, pengaturan, privasi, tentang
content/*.js          konten: placement.js, unit1.js, unit2.js, unit3.js
tools/                alat uji (Node 22 dan Chrome headless, tanpa paket npm)
DESIGN.md             prinsip, alur layar, skema data
DECISIONS.md          keputusan penting dan alasannya
STATUS.md             status tahap, hasil uji, masalah yang diketahui
```

## Cara menambah unit

1. Salin `content/unit3.js` menjadi misalnya `content/unit4.js`, lalu ganti `id` (unik, misalnya `u4`), `order`, `level`, dan isinya.
2. Tambahkan baris berikut di `index.html`, di bagian konten (setelah `js/content.js` dan sebelum `js/tts.js`):
   ```html
   <script src="content/unit4.js"></script>
   ```
3. Jalankan `node tools/validate-content.js` dan perbaiki semua GALAT.
4. Buka aplikasi. Unit muncul di peta level sesuai `level`.

## Skema konten

### Tes penempatan (`Dojo.content.setPlacement`)

```js
Dojo.content.setPlacement({
  questions: [
    { id: 'p01', level: 'A1',            // 'A1' | 'A2' | 'B1'
      skill: 'grammar',                  // 'reading' (wajib passage) | 'grammar' | 'listening' (wajib audio)
      passage: '...', audio: '...',      // opsional sesuai skill; audio dibacakan TTS
      q: 'My name ___ Dina.', options: ['is', 'am', 'are'], answer: 0,
      explain: 'Penjelasan singkat dalam bahasa Indonesia.' }
  ]
});
```
Level hasil = level tertinggi dengan ketepatan minimal 70 persen, asalkan semua level di bawahnya juga lulus.

### Unit (`Dojo.content.addUnit`)

```js
Dojo.content.addUnit({
  id: 'u4', order: 4, level: 'A2', draft: true,
  title: { id: 'Judul Indonesia', en: 'English title' },
  scenario: { id: 'Situasi kerja', en: '...' },
  cando: [ { id: 'u4-cd-s', skill: 'speaking', text: { id: 'Saya bisa ...', en: 'I can ...' } } ], // skill: reading|listening|writing|speaking
  cards: [  // 12 sampai 15
    { id: 'u4-01', en: 'chunk', meaning: 'arti Indonesia', example: 'Kalimat contoh.',
      cloze: { text: 'Kalimat dengan ___.', answer: 'kata' /* atau ['a', 'b'] */, hint: 'opsional' } }
  ],
  writing:   { id, task, situation, minWords, maxWords, frame: [], phrases: [], rubric: [{ text }], model, modelNotes },
  shadowing: { title, lines: ['kalimat 1', ...], tips },
  interview: { question, prepSeconds, answerSeconds, structure: [], phrases: [], rubric: [{ text }], model, modelNotes },
  sessions: [ /* tepat 5 */ { title, goal, minutes, steps: [ /* lihat jenis langkah */ ] } ],
  assessment: { questions: [ /* minimal 10; pilihan ganda atau { kind: 'type', prompt, answer, hint, explain }; field skill */ ] }
});
```

Teks `{ id, en }` boleh diganti string biasa. Gunakan kutip lurus (`'` dan `"`) dan jangan memakai em dash atau en dash; validator menolaknya.

### Jenis langkah sesi

Setiap langkah punya `type`, `strand` (`input`, `focus`, `output`, `fluency`, harus berurutan dalam satu sesi dan keempatnya ada), serta opsional `title`, `intro`, `summary`.

| type | Field | Keterangan |
|---|---|---|
| `read` | `text`, `glossary[{en,id}]`, `questions[]` | Teks bacaan; paragraf dipisah baris kosong |
| `listen` | `text` atau `lines[{who,text}]`, `questions[]`, `sourceUrl?` | Audio TTS, transkrip terbuka setelah semua soal dijawab; `sourceUrl` untuk tautan audio asli opsional |
| `dictation` | `items[{text}]` | Dikte per kalimat, dinilai per kata |
| `gap` | `text` dengan `{{jawaban}}` atau `{{a\|b}}` | Isi rumpang sambil mendengar |
| `vocab` | `cards[id]` | Kenalkan kartu baru lalu kuis (arti, lalu isian) |
| `review` | `max?` | Ulang kartu jatuh tempo (dinilai Leitner) |
| `focus` | `note`, `examples[{en,id}]`, `exercises[]` | Latihan: `{kind:'mcq'}`, `{kind:'order', words, answer}`, `{kind:'type', prompt, answer, hint}` |
| `write` | `ref: 'writing'`, `revise?` | Tugas menulis unit; `revise: true` memuat draf sebelumnya |
| `shadow` | `ref: 'shadowing'` | Empat tahap: dengar, tirukan dengan teks, tanpa teks, rekam dan bandingkan |
| `interview` | `ref: 'interview'` | Pertanyaan dibacakan, waktu bersiap dan menjawab, rubrik, model |
| `speak` | `task, question, prepSeconds, answerSeconds, structure, phrases, rubric, model` | Tugas bicara bebas |
| `talk432` | `topic`, `prompts[]`, `times?` | Bicara tiga kali dengan waktu menyusut (bawaan 2/1,5/1 menit atau 4/3/2 di Pengaturan) |
| `speedread` | `text`, `questions[]` | Baca cepat teks mudah, hitung kata per menit |

Soal pilihan ganda: `{ q, options: [...], answer: <indeks dari 0>, explain: 'bahasa Indonesia' }`. Setiap soal harus punya satu jawaban benar yang tidak ambigu. Urutan opsi diacak oleh aplikasi saat tampil (stabil per soal per percobaan), jadi tulis `answer` sesuai urutan di konten; `noShuffle: true` pada soal mematikan pengacakan. Validator memberi PERINGATAN bila lebih dari 60 persen jawaban benar dalam satu unit atau tes berada di indeks yang sama.

Isian cloze kartu: bila ada lebih dari satu kata yang wajar, tulis semuanya di `answer` (array). Bila kalimat bisa diisi kata lain yang juga benar, beri `hint` berawalan `Arti:` (misalnya `'Arti: tinggal'`) supaya hanya satu jawaban yang masuk akal.

## PWA: pasang di HP dan pakai offline

English Dojo bisa dipasang dari Chrome dan jalan tanpa internet. Mode `file://` tetap berjalan seperti biasa: service worker dan manifest tidak aktif di sana, dan Console tidak mencatat galat.

Berkas PWA: `manifest.json`, `service-worker.js`, `js/pwa.js` (pendaftaran dan pesan versi baru), `icons/` (192, 512, maskable). Service worker hanya didaftarkan di `https:` atau `localhost`/`127.0.0.1`. Strategi cache-first untuk daftar aset yang eksplisit; navigasi tanpa jaringan jatuh ke `index.html`; rute hash tidak terganggu.

### Mencoba di komputer
```
python3 -m http.server 5500 --bind 127.0.0.1
```
Buka `http://127.0.0.1:5500/index.html`, tunggu sebentar, lalu matikan server dan muat ulang: aplikasi tetap terbuka. Uji otomatis: `node tools/pwa-test.js`.

### Wajib: naikkan versi cache setiap konten atau aset berubah
Cache lama tetap dipakai sampai nama cache berubah, jadi perubahan pada `content/*.js`, `js/*`, `css/*`, `index.html`, atau ikon tidak akan sampai ke pemain tanpa langkah ini:
```
node tools/bump-cache.js     # hitung hash aset, naikkan CACHE_VERSION (english-dojo-v1 menjadi v2, dst.)
node tools/dash-test.js           # dashboard di 360/768/1024/1440 px, terang dan gelap, isi dan kosong, pengaturan kenyamanan
node tools/check-pwa.js      # gagal bila aset berubah tetapi versi belum dinaikkan
```
Menambah berkas baru: daftarkan di `ASSETS` pada `service-worker.js` (validator memberi tahu bila ada yang lupa), lalu jalankan `bump-cache.js`. Pemain yang sudah memasang melihat pesan "Versi baru tersedia. Muat ulang"; halaman tidak dimuat ulang sendiri.

### Deploy manual ke hosting statis
Tidak ada langkah build. Seret seluruh folder proyek (isi folder ini, dengan `index.html` di akar) ke Netlify Drop, atau unggah ke hosting statis berbasis https mana pun. Jangan menyertakan folder `tools/` bila tidak perlu (aplikasi tidak memakainya). Setelah deploy, buka alamat https di Chrome HP lalu pasang lewat menu tiga titik, "Instal aplikasi". Tiap alamat punya data belajar sendiri; pindah alamat atau perangkat membutuhkan Ekspor dan Impor di Pengaturan.

### Ikon
`node tools/make-icons.js` membuat ulang ikon PNG tanpa paket (warna utama #0e5a64). Ikon maskable memakai area aman 80 persen.

### Uji di HP asli
Suara TTS, pengenalan ucapan, mikrofon, dan tampilan ikon maskable bergantung pada perangkat dan tidak bisa diuji di sini. Coba di HP sungguhan: audio berbunyi setelah ketukan pertama, izin mikrofon, mode offline (mode pesawat), dan ikon di layar utama.

## Dashboard dan tampilan

Beranda adalah dashboard terang yang lembut: sapaan dan tanggal, kotak hero dengan tombol "Lanjut belajar" dan cincin target harian, kartu statistik (hari beruntun, kartu jatuh tempo, menit hari ini, level CEFR), pintasan "Mulai dari sini", ulasan jatuh tempo, sesi berikutnya dengan progres unit, grafik area 14 hari, batang mingguan, donat empat untai, heatmap 12 minggu, dan peta level. Grafik hanya tampil bila datanya ada; pemain baru melihat ajakan memulai. Semua grafik dibuat sendiri dengan SVG dan CSS (`js/charts.js`) dan punya padanan teks untuk pembaca layar.

- HP (di bawah 640 px): satu kolom dan tab bawah. Tablet (640 sampai 1024 px): dua kolom. Desktop (di atas 1024 px): sidebar kiri yang bisa dilipat, header sapaan dan tanggal, bento grid 12 kolom (maksimum 1400 px).
- Tema terang adalah bawaan. Tema gelap, ukuran teks, kepadatan, gerak, dan target harian ada di Pengaturan, bagian "Tampilan dan kenyamanan". Semuanya disimpan di kunci terpisah `english.ui.v1` (tidak ikut berkas Ekspor, `english.v1` tidak disentuh). Bawaan gerak mengikuti pengaturan sistem.
- Sistem desain ada di bagian atas `css/style.css` (variabel warna terang dan gelap, bentuk, jarak, bayangan). Warna baru wajib lolos `node tools/contrast.js` di kedua tema.
- Tangkapan layar: `node tools/shots.js docs/screens/after` (data contoh dibuat oleh skrip itu, bukan data pribadi). Sebelum dan sesudah ada di `docs/screens/before` dan `docs/screens/after`.
- Berkas baru berarti harus didaftarkan di `ASSETS` pada `service-worker.js`, lalu jalankan `node tools/bump-cache.js`.

## Pengujian

```
node tools/unit-tests.js          # logika murni (Leitner, streak, penyimpanan, skor penempatan)
node tools/validate-content.js    # skema konten
node tools/flows.js [url] [nama...] # 18 alur di Chrome headless (default file://), boleh pilih nama alur
node tools/smoke.js [url] [lebar] # semua rute, galat konsol, scroll horizontal
node tools/tour.js "" 360         # tangkapan layar tiap jenis langkah dan cek target sentuh
node tools/contrast.js            # kontras WCAG warna utama
node tools/check-pwa.js           # manifest, ikon, daftar aset service worker, kesegaran versi cache
node tools/pwa-test.js            # SW di localhost, offline setelah server mati, pesan versi baru, file:// tanpa galat
```
Alat uji memakai Node 22 dan Chrome (`/usr/bin/google-chrome`, ubah lewat variabel `CHROME`). Tidak ada paket npm.

## Batasan

- Kualitas audio bergantung pada suara TTS di perangkat. Pengenalan suara otomatis hanya petunjuk kasar dan mati secara bawaan.
- Latihan dengan manusia (rekan, guru, wawancara simulasi) tetap diperlukan.
- Mode bahasa Inggris baru menerjemahkan menu, tombol, dan label utama.
- Unit B1 dan B2 belum ada; halaman Kemajuan hanya menampilkan sasarannya.
