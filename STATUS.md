# STATUS English Dojo

Dokumen ini cukup untuk melanjutkan pekerjaan dari sesi baru. Kode sumber utama ada di `/mnt/project-files/english-dojo/` (salinan) dan riwayat git ada di `english-dojo.git.bundle` (pulihkan dengan `git clone english-dojo.git.bundle english-dojo`).

## Tahap
- [x] 1. DESIGN.md, DECISIONS.md, STATUS.md, kerangka file
- [x] 2. Layout, router, penyimpanan, dashboard peta level, tes penempatan (struktur), pemeriksaan tampilan pertama
- [x] 3. Pemutar sesi: membaca, kosakata Leitner, fokus bahasa
- [x] 4. Mendengar (TTS, dikte, rumpang)
- [x] 5. Menulis dan berbicara
- [x] 6. Kemajuan, penilaian unit, ekspor/impor, Privasi, Tentang, poles
- [x] 7. Konten: tes penempatan dan 3 unit
- [x] 8. Pemeriksaan akhir

## Cara menguji
- `node tools/smoke.js [url] [lebar]`: buka semua rute, cek galat konsol, teks kosong, dan scroll horizontal; tangkapan layar di `.test-out/`.
- `node tools/flows.js [url] [nama-alur]`: alur di Chrome headless (default `file://`; untuk Live Server jalankan `python3 -m http.server 5500` lalu beri `http://127.0.0.1:5500/index.html`).
- `node tools/unit-tests.js`: logika murni di Node (utilitas, Leitner, streak, penyimpanan, skor penempatan).
- `tools/fixture.js`: unit uji berisi semua jenis langkah; dimuat oleh flows.js, tidak oleh index.html.
- `node tools/validate-content.js`: validasi skema konten (tes penempatan dan unit).
- `node tools/contrast.js`: rasio kontras WCAG untuk warna di `css/style.css`.
- `node tools/dash-test.js [url]`: dashboard di semua lebar dan tema; `node tools/shots.js <folder>` membuat tangkapan layar.
- `node tools/check-pwa.js` dan `node tools/pwa-test.js`: validator PWA dan uji offline. Setelah mengubah aset atau konten, jalankan `node tools/bump-cache.js` lebih dulu (lihat README).

## Sudah diuji
- Dashboard baru (23 Desember 2026): `tools/dash-test.js` 291 pemeriksaan lolos di file:// dan http (360, 768, 1024, 1440 px; terang dan gelap; data terisi dan kosong; tanpa scroll horizontal, tombol utama terjangkau dan tidak tertutup, target sentuh 44 px, teks isi 16 px, 6 sampai 9 kotak, satu gradasi, padanan teks grafik, tooltip, pengaturan kenyamanan, kunci `english.ui.v1` terpisah, menu samping terlipat, tanpa galat Console). Uji lain: 14 uji unit (2 baru untuk preferensi), 18 alur file:// dan http, smoke 11 rute di 360, 768, 1024, 1440 px, tur 360 px bersih, kontras dua tema lolos, validator konten sama (1 peringatan u3), validator PWA 0 galat (versi cache v3), uji offline PWA 23 pemeriksaan. Belum diuji: perangkat nyata (keterbacaan, kenyamanan mata, performa HP kelas menengah, animasi), Safari/iOS.
- PWA (22 Desember 2026): manifest, ikon 192/512/maskable, service worker cache-first, pendaftaran hanya di https/localhost, pesan "Versi baru tersedia", bagian "Pasang di HP" di Tentang. Uji: `tools/pwa-test.js` 23 pemeriksaan lolos di Chrome headless (file:// tanpa galat Console dan tanpa SW; localhost: SW aktif, 33 aset di cache, manifest terbaca tanpa galat, tanpa galat kelayakan pasang; server dimatikan lalu muat ulang, rute hash, alamat akar, navigasi tak dikenal, data localStorage, dan soal penempatan tetap jalan; versi baru memunculkan pesan tanpa muat ulang otomatis, tombol Muat ulang menerapkannya dan cache lama dihapus), `tools/check-pwa.js` 0 galat, 12 uji unit (3 baru untuk logika pendaftaran), 18 alur di file:// dan http, smoke 11 rute 360 px di kedua alamat, tur 360 px bersih, kontras lolos, validator konten sama (1 peringatan u3).
- PWA yang tidak bisa diuji di sini: kotak dialog pemasangan dan "Instal aplikasi" di Chrome Android asli, tampilan ikon maskable di HP, suara TTS dan mikrofon di HP, perilaku di iOS/Safari, dan https sungguhan (hanya localhost yang diuji).
- Penemuan tes penempatan (21 Desember 2026): kartu tes untuk pemain baru di Beranda dengan tombol lewati, tautan Ulangi tes penempatan di Kemajuan dan Pengaturan dengan konfirmasi di tempat. Uji: 18 alur Chrome lolos di file:// dan http (baru: `newPlayerCard` termasuk kasus membuka sesi tanpa menyelesaikannya lalu kembali ke Beranda dan mengerjakan tes dari kartu, `retestLinks` untuk konfirmasi, Batal, tes ditinggalkan, tes diselesaikan, dan tanpa hasil lama; `skipPlacement` diperbarui), 9 uji unit, validator konten (peringatan kemiringan u3 yang sama), smoke 11 rute di kedua alamat, tur layar 360 px bersih, kontras lolos.
- Perbaikan mutu (21 Desember 2026, tiga item): pengacakan opsi stabil per soal per percobaan, tombol "Saya tidak tahu" terpisah dengan berhenti dini di tes penempatan, cloze Unit 1 dan model tulisan. Uji: 9 uji unit (termasuk permutasi berbenih dan skor berhenti dini), validator konten 0 galat 1 peringatan (kemiringan jawaban u3, 72 persen di indeks 0; konten tidak diubah), 16 alur Chrome lolos di file:// dan di http (alur baru: berhenti dini setelah 3 "tidak tahu" di B1, berhenti di A1, "tidak tahu" tidak berturut-turut tidak menghentikan tes, urutan opsi stabil dalam satu percobaan dan bervariasi antar percobaan), smoke 11 rute di 360 px di kedua alamat, tur layar 360 px tanpa masalah tata letak, kontras tetap lolos.
- Tahap 8 (pemeriksaan akhir, 21 Desember 2026):
  - `file://` dan server http lokal (setara Live Server): 13 alur lolos di keduanya, smoke 11 rute lolos di lebar 360 px di keduanya, tanpa galat konsol.
  - localStorage kosong (alur placement, skip, sesi) dan terisi (realContent menjalankan 15 sesi dan 3 penilaian, lalu beranda, kemajuan, kartu, unit dirender ulang dengan data); data rusak dan localStorage yang melempar galat ditangani.
  - Tanpa mikrofon: alur noMic (tombol rekam tidak tampil, petunjuk mode tanpa mikrofon tampil, wawancara tetap bisa diselesaikan). Dengan mikrofon palsu Chrome: rekaman terbentuk dan bisa diputar.
  - Layar HP: `tools/tour.js` di 360 px memeriksa semua jenis langkah dari konten asli; tidak ada scroll horizontal, elemen keluar layar, atau target sentuh di bawah 44 px. Tangkapan layar diperiksa manual.
  - Kontras: 23 pasangan warna lolos WCAG AA. Fokus keyboard memakai `:focus-visible` (garis 3 px) pada tombol dan tautan native.
  - Pemeriksaan antislop-ui kedua dijalankan (plugin terpasang); perbaikan dan temuan yang diabaikan dicatat di DECISIONS.md.
  - Validator konten: 0 galat, 0 peringatan. Tidak ada em dash atau en dash di berkas proyek.
- Tahap 1: struktur file dan semua `<script>` di index.html menunjuk file yang ada.
- Tahap 7: validator konten 0 galat 0 peringatan; alur `realContent` menjalankan 15 sesi dan 3 penilaian dari konten asli tanpa galat konsol, 42 kartu dikenalkan, layar beranda, kemajuan, kartu tetap jalan dengan data terisi.
- Tahap 6: penilaian unit (lulus, can-do tersimpan, skor muncul di Kemajuan), ekspor/impor JSON (impor rusak ditolak, field bawaan tetap ada), hapus data dua langkah, toggle bahasa (en dan campuran otomatis untuk B1), banner ekspor mingguan muncul dan bisa ditunda 7 hari. 12 alur lolos.
- Tahap 5: tugas menulis (frasa disisipkan, penghitung kata, tombol coba nonaktif sebelum menulis, draf tersimpan, rubrik, model, permintaan koreksi berisi tugas, rubrik dengan penilaian diri, level, dan tulisan), shadowing 4 tahap, simulasi wawancara dengan waktu bersiap dan menjawab serta rekaman otomatis (diuji dengan mikrofon palsu Chrome), 4/3/2 tiga ronde, baca cepat dengan kata per menit, mode tanpa mikrofon (tombol rekam tidak muncul, petunjuk tampil). Pengenalan suara otomatis tidak bisa diuji di headless.
- Tahap 4: transkrip terkunci sampai soal dijawab, dikte menerima bentuk panjang (I am = I'm) dan menandai kata yang hilang, rumpang menerima jawaban alternatif (`{{a|b}}`), dialog memakai suara berbeda per pembicara bila perangkat punya lebih dari satu suara bahasa Inggris. Audio TTS sendiri tidak bisa diuji di Chrome headless (tidak ada suara); perlu dicek manual di perangkat.
- Tahap 3: alur sesi penuh dengan unit uji (baca, kartu baru, fokus bahasa: pilihan ganda, susun kata, isian; ulang kartu), sesi tercatat selesai, kartu baru masuk kotak 1, ulang kartu di layar Kartu menurunkan kartu salah ke kotak 1. 7 uji unit lolos.
- Tahap 2: smoke di 360 dan 390 px (file:// dan http), alur tes penempatan (hasil A2 bila A1 dan A2 benar), lewati tes, data localStorage rusak tetap membuka beranda. Kontras semua lolos AA. Pemeriksaan antislop-ui pertama dijalankan (plugin terpasang), temuan dicatat di DECISIONS.md.

## Unit B1 dan B2
Ditambahkan Unit 4 (B1, laporan bug dan progres) dan Unit 5 (B2, keputusan teknis dengan klien), keduanya draf yang belum diperiksa pengajar. Alur `realContent` kini menjalankan 25 sesi dan 5 penilaian dengan 70 kartu.

## Langkah berikutnya
Semua tahap selesai. Usulan berikutnya: (1) pemeriksaan konten oleh pengajar manusia, (2) uji manual TTS dan pengenalan suara di HP Android dan iPhone, (3) terjemahan penuh antarmuka untuk mode Inggris, (4) tambahan unit B1 dan B2 (rapat, dokumentasi teknis), serta soal tes penempatan sampai B2.

## Masalah yang diketahui
- Peringatan validator: unit u3 punya 72 persen jawaban benar di indeks 0 pada konten (tidak berpengaruh di aplikasi karena opsi diacak saat tampil). Rapikan saat konten diperiksa manusia.
- Mode bahasa Inggris/campuran baru menerjemahkan menu, tombol, dan label utama; instruksi lain masih bahasa Indonesia.
- Belum diuji dengan pembaca layar dan belum diuji di Safari/iOS (tidak tersedia di lingkungan ini).
- TTS dan pengenalan suara tidak bisa diuji otomatis di Chrome headless; perlu dicek manual di perangkat nyata.
