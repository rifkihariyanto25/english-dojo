/*
 * Unit 4 (B1): Melaporkan bug dan menjelaskan progres.
 * DRAF orisinal. Perlu diperiksa pengajar manusia sebelum dipakai luas.
 * Semua nama orang, klien, dan proyek fiktif.
 */
Dojo.content.addUnit({
  id: 'u4',
  order: 4,
  level: 'B1',
  draft: true,
  title: { id: 'Unit 4: Melaporkan bug dan progres', en: 'Unit 4: Reporting bugs and progress' },
  scenario: { id: 'Pengguna tidak bisa membayar lewat aplikasi. Kamu menulis laporan bug, memberi kabar di stand-up, dan menjelaskan cara kamu memperbaikinya.', en: 'Users cannot pay in the app. You report the bug, share your progress, and explain the fix.' },

  cando: [
    { id: 'u4-cd-w', skill: 'writing', text: { id: 'Saya bisa menulis laporan bug yang runtut: langkah, hasil yang diharapkan, dan hasil yang terjadi.', en: 'I can write a clear bug report with steps, expected result, and actual result.' } },
    { id: 'u4-cd-r', skill: 'reading', text: { id: 'Saya bisa memahami laporan bug dan diskusi tim tentang penyebabnya.', en: 'I can understand a bug report and the team discussion about its cause.' } },
    { id: 'u4-cd-l', skill: 'listening', text: { id: 'Saya bisa menangkap poin utama stand-up: yang selesai, yang dikerjakan, dan hambatan.', en: 'I can catch the main points of a stand-up meeting.' } },
    { id: 'u4-cd-s', skill: 'speaking', text: { id: 'Saya bisa menceritakan bagaimana saya menemukan dan memperbaiki sebuah bug.', en: 'I can explain how I found and fixed a bug.' } }
  ],

  cards: [
    { id: 'u4-01', en: 'reproduce the bug', meaning: 'memunculkan kembali bug', example: 'I can reproduce the bug on my phone.', cloze: { text: 'I can ___ the bug on my phone.', answer: 'reproduce' } },
    { id: 'u4-02', en: 'steps to reproduce', meaning: 'langkah untuk memunculkan bug', example: 'Please add the steps to reproduce.', cloze: { text: 'Please add the ___ to reproduce.', answer: 'steps' } },
    { id: 'u4-03', en: 'expected result', meaning: 'hasil yang seharusnya', example: 'The expected result is a success message.', cloze: { text: 'The ___ result is a success message.', answer: 'expected' } },
    { id: 'u4-04', en: 'instead', meaning: 'malah, sebagai gantinya', example: 'The page stays blank instead.', cloze: { text: 'The page stays blank ___.', answer: 'instead' } },
    { id: 'u4-05', en: 'root cause', meaning: 'akar masalah', example: 'We have found the root cause.', cloze: { text: 'We have found the ___ cause.', answer: 'root' } },
    { id: 'u4-06', en: 'roll back', meaning: 'kembalikan ke versi sebelumnya', example: 'We had to roll back the release.', cloze: { text: 'We had to ___ back the release.', answer: 'roll' } },
    { id: 'u4-07', en: 'be blocked by', meaning: 'terhambat oleh', example: 'I am blocked by a missing API key.', cloze: { text: 'I am ___ by a missing API key.', answer: 'blocked' } },
    { id: 'u4-08', en: 'look into', meaning: 'menyelidiki', example: 'I will look into the error this morning.', cloze: { text: 'I will look ___ the error this morning.', answer: 'into' } },
    { id: 'u4-09', en: 'figure out', meaning: 'mencari tahu sampai paham', example: 'I need to figure out why it fails.', cloze: { text: 'I need to ___ out why it fails.', answer: 'figure' } },
    { id: 'u4-10', en: 'affect', meaning: 'berdampak pada', example: 'The bug does not affect old orders.', cloze: { text: 'The bug does not ___ old orders.', answer: 'affect' } },
    { id: 'u4-11', en: 'so far', meaning: 'sejauh ini', example: 'So far, only two users have reported it.', cloze: { text: 'So ___, only two users have reported it.', answer: 'far' } },
    { id: 'u4-12', en: 'workaround', meaning: 'solusi sementara', example: 'There is a simple workaround for now.', cloze: { text: 'There is a simple ___ for now.', answer: 'workaround' } },
    { id: 'u4-13', en: 'deploy a fix', meaning: 'memasang perbaikan ke server', example: 'We will deploy a fix this afternoon.', cloze: { text: 'We will ___ a fix this afternoon.', answer: 'deploy' } },
    { id: 'u4-14', en: 'keep you posted', meaning: 'terus memberimu kabar', example: 'I will keep you posted.', cloze: { text: 'I will keep you ___.', answer: 'posted' } }
  ],

  writing: {
    id: 'u4-w',
    task: { id: 'Tulis laporan bug: pengguna Android tidak bisa menyelesaikan pembayaran. Tulis judul, langkah, hasil yang diharapkan, hasil yang terjadi, dampak, dan solusi sementara bila ada.' },
    situation: { id: 'Pembaca: developer lain yang belum melihat masalah ini. Ia harus bisa mengulang bug hanya dengan membaca laporanmu.' },
    minWords: 60, maxWords: 140,
    frame: ['Judul yang spesifik', 'Langkah untuk memunculkan bug, berurutan', 'Hasil yang diharapkan', 'Hasil yang terjadi', 'Dampak: siapa yang terkena', 'Solusi sementara'],
    phrases: ['Title:', 'Steps to reproduce:', 'Expected result:', 'Actual result:', 'This affects', 'So far,', 'As a workaround,'],
    rubric: [
      { text: 'Judul menyebut masalah dan tempatnya.' },
      { text: 'Langkah ditulis berurutan dan bisa diikuti.' },
      { text: 'Hasil yang diharapkan dan yang terjadi dipisahkan.' },
      { text: 'Dampak disebutkan.' },
      { text: 'Tidak ada tebakan yang ditulis sebagai fakta.' }
    ],
    model: "Title: Android app: payment button does nothing after choosing bank transfer\nSteps to reproduce:\n1. Add any item to the cart.\n2. Open the checkout page.\n3. Choose bank transfer and tap Pay.\nExpected result: the app shows the payment instructions.\nActual result: nothing happens and the order stays unpaid.\nThis affects Android users only. So far, I have reproduced it on two phones. As a workaround, users can pay through the website.",
    modelNotes: { id: 'Perhatikan: judul spesifik, satu tindakan per langkah, dan fakta yang sudah diperiksa saja.' }
  },

  shadowing: {
    title: 'Stand-up update',
    lines: ['Yesterday I looked into the payment bug.', 'I can reproduce it on Android, but not on iOS.', 'Today I am going to check the server logs.', 'If I find the root cause, I will deploy a fix.', 'I will keep you posted.'],
    tips: { id: 'Berhenti sebentar setelah koma. Tekan Android, iOS, logs, dan fix. Kata penghubung seperti but dan if diucapkan ringan.' }
  },

  interview: {
    question: 'Tell me about a difficult bug you fixed.',
    prepSeconds: 45, answerSeconds: 90,
    structure: ['Situasi: aplikasi apa dan masalahnya', 'Cara kamu menemukan penyebabnya', 'Tindakan yang kamu ambil', 'Hasil dan hal yang kamu pelajari'],
    phrases: ['A few months ago, ...', 'The problem was that ...', 'First, I tried to ...', 'It turned out that ...', 'Since then, I have ...'],
    rubric: [
      { text: 'Saya menjelaskan masalahnya sebelum solusinya.' },
      { text: 'Saya memakai past simple untuk urutan kejadian.' },
      { text: 'Saya menyebut apa yang saya pelajari.' },
      { text: 'Saya menghubungkan kalimat dengan so, because, atau but.' }
    ],
    model: "A few months ago, some users could not log in on our mobile app. The strange thing was that it worked well on my phone. First, I read the server logs, and then I asked a user for more details. It turned out that the app failed when the phone used a different date format. I changed the code and added a test for that case. Since then, I have always tested with more than one phone setting.",
    modelNotes: { id: 'Contoh ini fiktif. Ganti dengan pengalamanmu sendiri dan jangan sebut data kantor yang rahasia.' }
  },

  sessions: [
    {
      title: 'Something is broken',
      goal: { id: 'Memahami laporan bug dan membedakan past simple dengan present perfect.' },
      minutes: 35,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: laporan dari tim dukungan', summary: 'Membaca pesan tentang masalah pembayaran',
          text: "Hi Raka,\n\nSince this morning, we have received five complaints about payments. All of the users have Android phones. They choose bank transfer and tap Pay, but nothing happens.\n\nYesterday everything worked well. We released a new version last night, so the two things may be connected. Could you look into it today?\n\nThanks,\nLena",
          glossary: [{ en: 'complaint', id: 'keluhan' }, { en: 'release', id: 'merilis' }, { en: 'connected', id: 'berhubungan' }],
          questions: [
            { q: 'How many complaints have arrived?', options: ['Two', 'Five', 'Fifteen'], answer: 1, explain: 'Teks: "we have received five complaints about payments".' },
            { q: 'What do the users have in common?', options: ['They use the website', 'They have new accounts', 'They have Android phones'], answer: 2, explain: 'Teks: "All of the users have Android phones."' },
            { q: 'Why does Lena mention the new version?', options: ['It may have caused the problem', 'It has fixed the problem', 'Users have not installed it'], answer: 0, explain: '"The two things may be connected" berarti versi baru mungkin penyebabnya, tetapi belum pasti.' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u4-01', 'u4-02', 'u4-03', 'u4-04', 'u4-05'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: present perfect dan past simple',
          note: 'Past simple dipakai untuk kejadian pada waktu lampau yang selesai dan disebutkan: yesterday, last night, at 9 a.m.\nPresent perfect (have atau has + bentuk ketiga) dipakai bila waktunya tidak disebutkan atau masih berlanjut sampai sekarang: so far, since this morning, already, yet.',
          examples: [{ en: 'We released a new version last night.', id: 'Kami merilis versi baru tadi malam.' }, { en: 'We have received five complaints since this morning.', id: 'Kami sudah menerima lima keluhan sejak pagi ini.' }, { en: "I haven't found the cause yet.", id: 'Saya belum menemukan penyebabnya.' }],
          exercises: [
            { kind: 'mcq', q: 'We ___ the new version last night.', options: ['have released', 'released', 'release'], answer: 1, explain: 'Last night adalah waktu lampau yang selesai, jadi past simple.' },
            { kind: 'mcq', q: 'So far, two users ___ the problem.', options: ['have reported', 'report', 'reporting'], answer: 0, explain: 'So far berarti sampai sekarang, jadi present perfect.' },
            { kind: 'mcq', q: 'I ___ the root cause yet.', options: ["didn't found", "don't found", "haven't found"], answer: 2, explain: 'Yet dengan kalimat negatif memakai present perfect.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['I', 'have', 'already', 'checked', 'the', 'logs'], answer: 'I have already checked the logs.', explain: 'Already diletakkan di antara have dan bentuk ketiga.' },
            { kind: 'type', prompt: 'The app ___ at 9 a.m. today.', hint: 'Bentuk lampau dari crash', answer: 'crashed', explain: 'Ada waktu tertentu (at 9 a.m.), jadi past simple: crashed.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: jelaskan masalahnya', summary: 'Menjelaskan bug kepada rekan',
          task: { id: 'Jelaskan masalah pembayaran kepada ketua tim: apa yang terjadi, siapa yang terkena, dan sejak kapan.' },
          question: 'What is happening with the payments?',
          prepSeconds: 45, answerSeconds: 60,
          structure: ['Masalah', 'Siapa yang terkena', 'Sejak kapan', 'Langkah berikutnya'],
          phrases: ['We have received ...', 'It only affects ...', 'It started ...', 'I am going to ...'],
          rubric: [{ text: 'Saya menyebut masalah dan dampaknya.' }, { text: 'Saya memakai present perfect atau past simple dengan tepat.' }, { text: 'Saya menyebut langkah berikutnya.' }],
          model: "We have received five complaints about payments since this morning. It only affects Android users. They tap Pay, but nothing happens. I think it started after last night's release, but I haven't confirmed that. I am going to check the logs now." },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca ulang inti masalah dengan cepat',
          text: 'Since this morning, the support team has received five complaints about payments. All of the users have Android phones. Nothing happens when they tap Pay. Yesterday everything worked well, but the team released a new version last night.',
          questions: [{ q: 'When did everything still work well?', options: ['Yesterday', 'This morning', 'Last week'], answer: 0, explain: 'Teks: "Yesterday everything worked well."' }] }
      ]
    },
    {
      title: 'The stand-up meeting',
      goal: { id: 'Memahami stand-up dan memakai first conditional untuk rencana.' },
      minutes: 35,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: stand-up pagi', summary: 'Mendengar laporan progres tim',
          lines: [
            { who: 'Maya', text: 'Morning, everyone. Raka, how is the payment bug going?' },
            { who: 'Raka', text: 'I can reproduce it on Android. It only happens with bank transfer.' },
            { who: 'Maya', text: 'Do you know the root cause?' },
            { who: 'Raka', text: 'Not yet. I think the new version sends the wrong bank code, but I need to check.' },
            { who: 'Tom', text: 'I have the logs from last night. I will send them to you after the meeting.' },
            { who: 'Raka', text: 'Great, thanks. If the logs confirm it, I will deploy a fix this afternoon.' },
            { who: 'Maya', text: 'And if they do not?' },
            { who: 'Raka', text: 'Then I will suggest that we roll back the release.' }
          ],
          questions: [
            { q: 'When does the bug happen?', options: ['With every payment', 'Only with bank transfer', 'Only on iOS'], answer: 1, explain: 'Raka berkata "It only happens with bank transfer."' },
            { q: 'What will Tom send?', options: ['The logs', 'A new design', 'A list of users'], answer: 0, explain: 'Tom berkata "I have the logs from last night. I will send them to you."' },
            { q: 'What will Raka do if the logs do not confirm his idea?', options: ['Deploy the fix anyway', 'Wait until next week', 'Suggest a rollback'], answer: 2, explain: '"I will suggest that we roll back the release" berarti menyarankan kembali ke versi lama.' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u4-06', 'u4-07', 'u4-08', 'u4-09', 'u4-10'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: if + present, will',
          note: 'First conditional dipakai untuk kemungkinan yang nyata di masa depan.\nPolanya: If + present simple, subjek + will + kata kerja dasar.\nSetelah if tidak dipakai will. Unless berarti if ... not.',
          examples: [{ en: 'If the logs confirm it, I will deploy a fix.', id: 'Kalau log membenarkannya, saya akan memasang perbaikan.' }, { en: "We won't release unless the tests pass.", id: 'Kami tidak akan merilis kecuali tesnya lolos.' }],
          exercises: [
            { kind: 'mcq', q: 'If the test ___, we will deploy tonight.', options: ['will pass', 'passes', 'passed'], answer: 1, explain: 'Setelah if memakai present simple: passes.' },
            { kind: 'mcq', q: 'If I find the problem, I ___ you.', options: ['will tell', 'told', 'telling'], answer: 0, explain: 'Klausa hasil memakai will + kata kerja dasar.' },
            { kind: 'mcq', q: 'We will not release ___ the tests pass.', options: ['if', 'because', 'unless'], answer: 2, explain: 'Unless berarti kecuali atau bila tidak.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['If', 'it', 'fails,', 'we', 'will', 'roll', 'back'], answer: 'If it fails, we will roll back.', explain: 'Klausa if di depan diikuti koma, lalu hasilnya.' },
            { kind: 'type', prompt: 'If you send the logs, I ___ look at them today.', answer: 'will', explain: 'Hasil di masa depan memakai will.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: laporan stand-up', summary: 'Menyampaikan progres dalam tiga bagian',
          task: { id: 'Sampaikan laporan stand-up: kemarin, hari ini, dan hambatan. Tambahkan satu kalimat dengan if.' },
          question: 'What did you do yesterday, what will you do today, and are you blocked?',
          prepSeconds: 45, answerSeconds: 60,
          structure: ['Kemarin', 'Hari ini', 'Hambatan', 'Rencana dengan if'],
          phrases: ['Yesterday I ...', 'Today I am going to ...', "I'm blocked by ...", 'If ..., I will ...'],
          rubric: [{ text: 'Ketiga bagian terdengar jelas.' }, { text: 'Kalimat dengan if tidak memakai will setelah if.' }, { text: 'Laporan selesai dalam satu menit.' }],
          model: "Yesterday I looked into the payment bug and reproduced it on Android. Today I am going to read the logs from Tom. I'm not blocked at the moment. If I find the cause before lunch, I will deploy a fix this afternoon." },
        { type: 'review', strand: 'fluency', title: 'Ulang cepat kartu', summary: 'Mengingat kartu secepat mungkin',
          intro: { id: 'Jawab secepat mungkin. Ucapkan frasanya sambil mengetik.' }, max: 12 }
      ]
    },
    {
      title: 'Writing the report',
      goal: { id: 'Membaca contoh laporan bug, lalu menulis laporanmu sendiri.' },
      minutes: 40,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: laporan bug lain', summary: 'Membaca laporan bug yang lengkap',
          text: "Title: Profile photo does not update after upload\nSteps to reproduce: open the profile page, tap the photo, choose a new picture, and tap Save.\nExpected result: the new photo appears immediately.\nActual result: the old photo stays until the user logs out and logs in again.\nThis affects all platforms. The photo is saved correctly on the server, so the problem is probably in the app's cache. As a workaround, users can log in again.",
          glossary: [{ en: 'immediately', id: 'segera' }, { en: 'correctly', id: 'dengan benar' }, { en: 'probably', id: 'kemungkinan besar' }],
          questions: [
            { q: 'What happens after the user taps Save?', options: ['The old photo stays', 'The app closes', 'The new photo appears'], answer: 0, explain: 'Actual result: "the old photo stays until the user logs out".' },
            { q: 'Is the photo saved on the server?', options: ['No', 'Yes', 'The report does not say'], answer: 1, explain: 'Teks: "The photo is saved correctly on the server".' },
            { q: 'How sure is the writer about the cache?', options: ['Completely sure', 'Not interested', 'Fairly sure, but not certain'], answer: 2, explain: '"Probably" menandai dugaan kuat yang belum pasti.' }
          ] },
        { type: 'dictation', strand: 'focus', title: 'Dikte', summary: 'Dikte kalimat kerja',
          items: [{ text: 'I can reproduce the bug on my phone.' }, { text: 'So far, only two users have reported it.' }, { text: 'We have not found the root cause yet.' }, { text: 'I will keep you posted.' }, { text: 'There is a simple workaround for now.' }] },
        { type: 'write', strand: 'output', ref: 'writing', title: 'Menulis: laporan bug', summary: 'Menulis laporan bug pembayaran' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: jelaskan bug tiga kali', summary: 'Bicara topik yang sama tiga kali, makin cepat',
          topic: 'Explain the payment bug to a new teammate.',
          prompts: ['what users see', 'who is affected', 'what you have checked', 'what you will do next'],
          times: [150, 120, 90] }
      ]
    },
    {
      title: 'What caused it',
      goal: { id: 'Menjelaskan sebab dan akibat, lalu latihan cerita wawancara.' },
      minutes: 40,
      steps: [
        { type: 'gap', strand: 'input', title: 'Dengar dan isi: Raka menemukan penyebabnya', summary: 'Mendengar dan mengisi kata yang hilang',
          text: "I have found the {{cause}} of the problem. The new version sends an empty bank {{code}} on Android. The server rejects the request, but the app does not show an {{error}}. That is why users think that nothing {{happens}}.",
          explain: 'Kata yang hilang membawa informasi utama tentang sebab dan akibat.' },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Empat kartu kosakata baru', cards: ['u4-11', 'u4-12', 'u4-13', 'u4-14'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: sebab, akibat, dan pertentangan',
          note: 'Because memperkenalkan sebab. So memperkenalkan akibat. Although dan but menunjukkan pertentangan.\nAlthough berada di awal klausa dan tidak dipakai bersama but dalam satu kalimat.',
          examples: [{ en: 'The server rejected it because the code was empty.', id: 'Server menolaknya karena kodenya kosong.' }, { en: 'Although the tests passed, the bug reached users.', id: 'Meskipun tes lolos, bug itu sampai ke pengguna.' }],
          exercises: [
            { kind: 'mcq', q: 'The request failed ___ the code was empty.', options: ['so', 'because', 'although'], answer: 1, explain: 'Klausa kedua adalah sebab, jadi memakai because.' },
            { kind: 'mcq', q: 'The code was empty, ___ the server rejected it.', options: ['so', 'because', 'although'], answer: 0, explain: 'Klausa kedua adalah akibat, jadi memakai so.' },
            { kind: 'mcq', q: '___ the tests passed, the app failed on Android.', options: ['Because', 'So', 'Although'], answer: 2, explain: 'Ada pertentangan antara tes lolos dan aplikasi gagal.' },
            { kind: 'mcq', q: 'Choose the correct sentence.', options: ['Although it was late, but we fixed it.', 'Because it was late, so we fixed it.', 'Although it was late, we fixed it.'], answer: 2, explain: 'Although tidak dipasangkan dengan but.' },
            { kind: 'type', prompt: 'The app showed no message, ___ users tapped Pay again.', answer: 'so', explain: 'Klausa kedua adalah akibat.' }
          ] },
        { type: 'interview', strand: 'output', ref: 'interview', title: 'Simulasi wawancara', summary: 'Menceritakan bug yang sulit' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: ceritakan minggu kerjamu', summary: 'Bicara tiga kali dengan waktu menyusut',
          topic: 'Tell a colleague about a problem you solved recently.',
          prompts: ['what the problem was', 'what you tried first', 'what worked and why'],
          times: [150, 120, 90] }
      ]
    },
    {
      title: 'Closing the incident',
      goal: { id: 'Mengulang isi unit: mendengar penjelasan akhir, shadowing, kartu, dan revisi laporan.' },
      minutes: 40,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: kabar setelah perbaikan', summary: 'Mendengar laporan akhir insiden',
          lines: [
            { who: 'Raka', text: 'Hi Lena, we deployed the fix at two o\'clock.' },
            { who: 'Lena', text: 'Great. What about the people who could not pay this morning?' },
            { who: 'Raka', text: 'Their orders are still open, so they can pay now without ordering again.' },
            { who: 'Lena', text: 'Should I send them a message?' },
            { who: 'Raka', text: 'Yes, please. Just say that the problem is fixed and apologise for the trouble.' },
            { who: 'Lena', text: 'OK. Let me know if anything changes.' }
          ],
          questions: [
            { q: 'When was the fix deployed?', options: ['At two o\'clock', 'At noon', 'This morning'], answer: 0, explain: 'Raka berkata "we deployed the fix at two o\'clock".' },
            { q: 'Do the users need to order again?', options: ['Yes', 'No', 'Only Android users'], answer: 1, explain: '"They can pay now without ordering again."' },
            { q: 'What will Lena do?', options: ['Test the fix', 'Refund the orders', 'Send a message to the users'], answer: 2, explain: 'Lena bertanya apakah perlu mengirim pesan, dan Raka menyetujuinya.' }
          ] },
        { type: 'shadow', strand: 'focus', ref: 'shadowing', title: 'Shadowing: laporan stand-up', summary: 'Shadowing bertahap dan rekam diri' },
        { type: 'review', strand: 'focus', title: 'Ulang kartu', summary: 'Mengulang kartu yang jatuh tempo', max: 20 },
        { type: 'write', strand: 'output', ref: 'writing', revise: true, title: 'Perbaiki laporan bugmu', summary: 'Memperbaiki tulisan dari sesi 3',
          intro: { id: 'Baca lagi laporanmu. Pastikan orang lain bisa mengikuti setiap langkah tanpa bertanya.' } },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca cepat ringkasan insiden',
          text: 'The new version sent an empty bank code on Android. The server rejected the request, and the app did not show an error. Raka deployed a fix in the afternoon. The open orders were still valid, so users could pay without ordering again.',
          questions: [{ q: 'What did the app fail to show?', options: ['An error', 'The price', 'The cart'], answer: 0, explain: 'Teks: "the app did not show an error".' }] }
      ]
    }
  ],

  assessment: {
    questions: [
      { skill: 'reading', passage: 'The export button works for small files, but it fails when the report has more than 500 rows. As a workaround, please export one month at a time.', q: 'When does the export fail?', options: ['With small files', 'With more than 500 rows', 'Every time'], answer: 1, explain: 'Teks: "fails when the report has more than 500 rows".' },
      { skill: 'reading', passage: 'The export button works for small files, but it fails when the report has more than 500 rows. As a workaround, please export one month at a time.', q: 'What should users do for now?', options: ['Export one month at a time', 'Use another app', 'Wait for one month'], answer: 0, explain: '"Workaround" adalah solusi sementara: ekspor per bulan.' },
      { skill: 'reading', passage: 'We rolled back the release at 10:15. Login works again. We are still looking for the root cause and will share it tomorrow.', q: 'What is still unknown?', options: ['Whether login works', 'When the rollback happened', 'The root cause'], answer: 2, explain: '"We are still looking for the root cause."' },
      { skill: 'listening', audio: "I'm blocked because the test server is down. I'll work on the documentation until it's back.", q: 'What will the speaker do now?', options: ['Fix the server', 'Write documentation', 'Go home'], answer: 1, explain: '"I\'ll work on the documentation until it\'s back."' },
      { skill: 'listening', audio: 'We have fixed the crash on Android, but the iOS problem is still open.', q: 'Which problem is not solved?', options: ['The iOS problem', 'The Android crash', 'Both problems'], answer: 0, explain: '"The iOS problem is still open" berarti belum selesai.' },
      { skill: 'listening', audio: 'If the tests pass this afternoon, we will release tonight. Otherwise we will wait until Monday.', q: 'What happens if the tests fail?', options: ['They release tonight', 'They release on Monday or later', 'They cancel the project'], answer: 1, explain: '"Otherwise we will wait until Monday."' },
      { skill: 'grammar', q: 'We ___ three bugs since Monday.', options: ['fixed', 'have fixed', 'are fix'], answer: 1, explain: 'Since Monday berlanjut sampai sekarang, jadi present perfect.' },
      { skill: 'grammar', q: 'If the server ___ again, I will call you.', options: ['fails', 'will fail', 'failed'], answer: 0, explain: 'Setelah if memakai present simple.' },
      { skill: 'grammar', q: '___ the fix is small, we should test it carefully.', options: ['Because of', 'So', 'Although'], answer: 2, explain: 'Although menunjukkan pertentangan.' },
      { skill: 'vocab', kind: 'type', prompt: 'We have found the root ___.', hint: 'Arti: penyebab', answer: 'cause', explain: 'Root cause berarti akar masalah.' },
      { skill: 'vocab', kind: 'type', prompt: 'I will look ___ the error this morning.', hint: 'Arti gabungan: menyelidiki', answer: 'into', explain: 'Look into berarti menyelidiki.' },
      { skill: 'vocab', kind: 'type', prompt: 'We had to ___ back the release.', hint: 'Arti gabungan: kembali ke versi lama', answer: 'roll', explain: 'Roll back berarti mengembalikan ke versi sebelumnya.' }
    ]
  }
});
