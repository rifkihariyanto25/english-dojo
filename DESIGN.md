# DESIGN English Dojo

## 1. Prinsip pedagogi

English Dojo adalah situs statis untuk pembelajar dewasa Indonesia level A1 sampai A2 yang menargetkan B1 kuat menuju B2 untuk keperluan kerja di bidang IT. Rancangannya bertumpu pada enam prinsip berikut.

1. **Empat untai seimbang.** Nation (2007) menyarankan agar waktu belajar dibagi kira-kira seimbang antara input bermakna, output bermakna, fokus bahasa, dan kelancaran. Setiap sesi (30 sampai 40 menit) karena itu terdiri atas empat bagian berurutan, dan aplikasi mencatat menit per untai supaya ketidakseimbangan terlihat di dashboard.
2. **Input yang dapat dipahami.** Krashen (1982) berargumen bahwa pemerolehan terjadi ketika input sedikit di atas level pembelajar. Teks A1 memakai kalimat sangat pendek, dan setiap teks hanya memuat sedikit kata di atas level.
3. **Output dan perhatian pada celah.** Hipotesis output (Swain, 1985) menyatakan bahwa memproduksi bahasa membuat pembelajar menyadari celah antara yang ingin dikatakan dan yang mampu dikatakan. Karena itu tugas menulis meminta pengguna mencoba dulu, lalu membandingkan dengan rubrik dan model.
4. **Retrieval practice dan pengulangan berjarak.** Mengingat kembali lebih efektif daripada membaca ulang (Karpicke & Roediger, 2008), dan jarak antarulangan meningkatkan retensi (Cepeda dkk., 2006). Kosakata memakai kartu Leitner tiga kotak (1, 3, 7 hari) dengan soal isian produktif, bukan hanya terjemahan satu arah.
5. **Kelancaran lewat materi yang sudah dikuasai.** Teknik 4/3/2 (Maurice, 1983; Nation, 1989) dan membaca ulang dengan waktu memakai bahasa yang sudah dikenal agar fokus pada kecepatan. Shadowing bertahap (Hamada, 2019) melatih persepsi bunyi dan prosodi.
6. **Can-do dan tujuan khusus.** Kemajuan dinyatakan sebagai deskriptor can-do CEFR (Council of Europe, 2020) per keterampilan. Tema unit diambil dari situasi kerja developer, sesuai pendekatan English for Specific Purposes (Hutchinson & Waters, 1987).

## 2. Alur layar

- **Beranda (dashboard):** tombol utama "Lanjut" menuju langkah berikutnya, peta level A1 sampai B2 dengan unit, kartu jatuh tempo, streak, grafik keseimbangan empat untai, banner pengingat ekspor bila lebih dari 7 hari.
- **Tes penempatan:** satu soal per layar, hasil berupa perkiraan level dan unit awal. Bisa dilewati.
- **Sesi:** pemutar langkah. Satu layar satu tugas, label untai di atas, satu tombol "Lanjut". Jenis langkah: baca, dengar, dikte, rumpang, kartu, fokus bahasa, menulis, shadowing, wawancara, 4/3/2, baca cepat, can-do.
- **Kartu:** ulangan kartu jatuh tempo di luar sesi.
- **Penilaian unit:** soal campuran dan penilaian diri can-do setelah sesi 5.
- **Kemajuan:** can-do per keterampilan, skor latihan, menit per untai.
- **Pengaturan:** bahasa pengantar, suara dan kecepatan TTS, mikrofon, ekspor dan impor JSON, peringatan origin. Opsi lanjutan tersembunyi dalam `<details>`.
- **Privasi** dan **Tentang**.

Navigasi memakai hash (`#/home`, `#/session/u1/2`) supaya berjalan di `file://`.

## 3. Skema data (localStorage `english.v1`)

```
{ version: 1, createdAt, settings: { uiLang: "auto"|"id"|"mix"|"en", voiceURI, rate, micEnabled, asrEnabled },
  level: { placement: "A1"|..., placedAt, current },
  progress: { "<unitId>": { sessionsDone: [1,2], stepIndex: {"3": 4}, assessment: { score, total, passedAt } } },
  cards: { "<cardId>": { box: 1|2|3, due: "YYYY-MM-DD", seen, correct, wrong } },
  minutes: { input, focus, output, fluency },  daily: { "YYYY-MM-DD": { input, focus, output, fluency } },
  cando: { "<candoId>": 0|1|2 },  scores: { "<unitId>:<stepKey>": { score, total, at } },
  writing: { "<unitId>:<taskId>": { text, checks: [..], at } },  lastExportAt, lastActiveDay, streak }
```

Semua akses dibungkus `try/catch`. Bila localStorage tidak tersedia, aplikasi berjalan di memori dan memberi tahu pengguna.

## 4. Skema konten

Konten adalah file `.js` yang dimuat lewat `<script>` dan memanggil `Dojo.content.addUnit({...})` atau `Dojo.content.setPlacement({...})`. Satu unit berisi `id`, `level`, `title`, `scenario`, `cando[]`, `cards[]` (12 sampai 15), `writing`, `shadowing`, `interview`, `sessions[5]`, dan `assessment`. Setiap sesi berisi `steps[]`, dan setiap langkah punya `type` serta `strand` (`input`, `focus`, `output`, `fluency`). Setiap soal pilihan ganda punya `answer` (indeks) dan `explain` (bahasa Indonesia). Rincian lengkap ada di README.

## Referensi

- Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D. (2006). Distributed practice in verbal recall tasks. *Psychological Bulletin, 132*(3), 354 sampai 380.
- Council of Europe. (2020). *Common European Framework of Reference for Languages: Companion volume*.
- Hamada, Y. (2019). Shadowing: What is it? How to use it. Where will it go? *RELC Journal, 50*(3).
- Hutchinson, T., & Waters, A. (1987). *English for Specific Purposes*. Cambridge University Press.
- Karpicke, J. D., & Roediger, H. L. (2008). The critical importance of retrieval for learning. *Science, 319*(5865), 966 sampai 968.
- Krashen, S. (1982). *Principles and Practice in Second Language Acquisition*. Pergamon.
- Maurice, K. (1983). The fluency workshop. *TESOL Newsletter, 17*(4). [needs verification]
- Nation, P. (1989). Improving speaking fluency. *System, 17*(3), 377 sampai 384.
- Nation, P. (2007). The four strands. *Innovation in Language Learning and Teaching, 1*(1), 2 sampai 13.
- Swain, M. (1985). Communicative competence: Some roles of comprehensible input and comprehensible output in its development. Dalam S. Gass & C. Madden (Ed.), *Input in Second Language Acquisition*. Newbury House.
