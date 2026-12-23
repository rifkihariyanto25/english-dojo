/*
 * Unit 2 (A2): Stand-up harian.
 * DRAF orisinal. Perlu diperiksa pengajar manusia sebelum dipakai luas.
 * Semua nama orang dan proyek fiktif.
 */
Dojo.content.addUnit({
  id: 'u2',
  order: 2,
  level: 'A2',
  draft: true,
  title: { id: 'Unit 2: Stand-up harian', en: 'Unit 2: The daily stand-up' },
  scenario: { id: 'Rapat singkat setiap pagi: apa yang selesai kemarin, apa yang dikerjakan hari ini, dan apa kendalanya.', en: 'The short daily meeting: yesterday, today, blockers.' },

  cando: [
    { id: 'u2-cd-s', skill: 'speaking', text: { id: 'Saya bisa menyampaikan update stand-up (kemarin, hari ini, kendala) dengan kalimat pendek.', en: 'I can give a short stand-up update.' } },
    { id: 'u2-cd-l', skill: 'listening', text: { id: 'Saya bisa menangkap tugas dan kendala rekan dalam update stand-up yang jelas.', en: "I can understand colleagues' tasks and blockers in a clear stand-up." } },
    { id: 'u2-cd-r', skill: 'reading', text: { id: 'Saya bisa membaca update tertulis di kanal stand-up dan menemukan siapa mengerjakan apa.', en: 'I can read written stand-up updates and find who does what.' } },
    { id: 'u2-cd-w', skill: 'writing', text: { id: 'Saya bisa menulis update stand-up singkat dengan format kemarin, hari ini, kendala.', en: 'I can write a short stand-up update.' } }
  ],

  cards: [
    { id: 'u2-01', en: 'stand-up meeting', meaning: 'rapat singkat harian', example: 'We have a stand-up meeting at 9:30.', cloze: { text: 'We have a ___ meeting at 9:30.', answer: ['stand-up', 'standup', 'stand up'] } },
    { id: 'u2-02', en: 'fix a bug', meaning: 'memperbaiki bug (kesalahan program)', example: 'Yesterday, I fixed a bug.', cloze: { text: 'Yesterday, I ___ a bug.', answer: 'fixed', hint: 'bentuk lampau' } },
    { id: 'u2-03', en: "I'm working on ...", meaning: 'Saya sedang mengerjakan ...', example: "Today, I'm working on the payment page.", cloze: { text: "Today, I'm ___ on the payment page.", answer: 'working' } },
    { id: 'u2-04', en: 'blocker', meaning: 'kendala yang menghambat pekerjaan', example: 'I have one blocker.', cloze: { text: 'I have one ___.', answer: 'blocker' } },
    { id: 'u2-05', en: "I'm waiting for ...", meaning: 'Saya sedang menunggu ...', example: "I'm waiting for the new API.", cloze: { text: "I'm waiting ___ the new API.", answer: 'for' } },
    { id: 'u2-06', en: 'finish (finished)', meaning: 'menyelesaikan (sudah menyelesaikan)', example: 'I finished the task yesterday.', cloze: { text: 'I ___ the task yesterday.', answer: 'finished', hint: 'bentuk lampau' } },
    { id: 'u2-07', en: 'pull request', meaning: 'permintaan penggabungan kode (PR)', example: 'I opened a pull request.', cloze: { text: 'I opened a pull ___.', answer: 'request' } },
    { id: 'u2-08', en: 'review', meaning: 'memeriksa (kode, dokumen)', example: 'Can you review my code?', cloze: { text: 'Can you ___ my code?', answer: 'review' } },
    { id: 'u2-09', en: 'No blockers.', meaning: 'Tidak ada kendala.', example: 'No blockers for me.', cloze: { text: 'No ___ for me.', answer: 'blockers' } },
    { id: 'u2-10', en: 'I need help with ...', meaning: 'Saya butuh bantuan untuk ...', example: 'I need help with the tests.', cloze: { text: 'I need ___ with the tests.', answer: 'help' } },
    { id: 'u2-11', en: 'almost done', meaning: 'hampir selesai', example: 'The API is almost done.', cloze: { text: 'The API is almost ___.', answer: 'done' } },
    { id: 'u2-12', en: 'deadline', meaning: 'tenggat waktu', example: 'The deadline is Friday.', cloze: { text: 'The ___ is Friday.', answer: 'deadline' } },
    { id: 'u2-13', en: 'on track', meaning: 'sesuai jadwal', example: 'We are on track for Friday.', cloze: { text: 'We are on ___ for Friday.', answer: 'track' } },
    { id: 'u2-14', en: "That's all from me.", meaning: 'Itu saja dari saya.', example: "That's all from me.", cloze: { text: "That's ___ from me.", answer: 'all' } }
  ],

  writing: {
    id: 'u2-w',
    task: { id: 'Tulis update stand-up tertulis untuk kanal #daily-standup. Pakai format kemarin, hari ini, kendala. Boleh memakai pekerjaan fiktif.' },
    situation: { id: 'Hari ini kamu tidak bisa ikut rapat stand-up, jadi tim memintamu menulis update di chat.' },
    minWords: 25, maxWords: 70,
    frame: ['Yesterday: pekerjaan yang sudah selesai (past simple)', 'Today: pekerjaan hari ini (am/is/are + -ing)', 'Blockers: apa yang menghambat, atau "No blockers"', 'Bila perlu: permintaan bantuan yang jelas, kepada siapa'],
    phrases: ['Yesterday, I', "Today, I'm working on", 'No blockers.', "I'm waiting for", 'I need help with', "It's almost done.", 'Can you review'],
    rubric: [
      { text: 'Ada tiga bagian: kemarin, hari ini, kendala.' },
      { text: 'Bagian kemarin memakai past simple (fixed, finished, wrote).' },
      { text: 'Bagian hari ini memakai am/is/are + -ing.' },
      { text: 'Kendala jelas: apa yang ditunggu atau dibutuhkan, dan dari siapa.' },
      { text: 'Singkat: tiap bagian satu atau dua kalimat.' }
    ],
    model: "Yesterday, I finished the login page and opened a pull request. I also fixed a small bug in the menu.\nToday, I'm working on the payment page.\nBlockers: I'm waiting for a review of my pull request. Maya, can you check it today?",
    modelNotes: { id: 'Perhatikan perubahan bentuk kata kerja: finished dan fixed untuk kemarin, I\'m working untuk hari ini. Permintaan bantuan menyebut nama orangnya.' }
  },

  shadowing: {
    title: 'A stand-up update',
    lines: ['Good morning, everyone.', 'Yesterday, I fixed a bug on the login page.', "Today, I'm working on the payment page.", 'I have one blocker.', "I'm waiting for a review of my pull request.", "That's all from me."],
    tips: { id: 'Ucapkan akhiran -ed pada fixed dengan bunyi /t/ yang ringan. Beri jeda pendek setelah Yesterday dan Today.' }
  },

  interview: {
    question: 'What did you work on in your last project?',
    prepSeconds: 30, answerSeconds: 60,
    structure: ['Jenis proyek atau aplikasinya', 'Peranmu dan tugas utamamu (past simple)', 'Satu masalah atau hasil, dan apa yang kamu lakukan'],
    phrases: ['In my last project, I worked on ...', 'I was a ... on a team of ...', 'I built ...', 'One problem was ...', 'I fixed it by ...', 'After that, ...'],
    rubric: [
      { text: 'Saya menyebut jenis proyeknya.' },
      { text: 'Saya menjelaskan peran saya dengan past simple.' },
      { text: 'Saya memberi satu contoh masalah atau hasil.' },
      { text: 'Jawaban saya runtut: proyek, peran, contoh.' }
    ],
    model: 'In my last project, I worked on a booking app for a small hotel. I was a front-end developer on a team of four people. I built the booking form and the payment page. One problem was a slow page. I fixed it by making the images smaller. After that, the page loaded much faster.',
    modelNotes: { id: 'Pewawancara biasanya ingin satu contoh konkret. Struktur proyek, peran, masalah, hasil membuat jawaban mudah diikuti.' }
  },

  sessions: [
    /* ---------- Sesi 1 ---------- */
    {
      title: 'What is a stand-up?',
      goal: { id: 'Memahami format stand-up dan memakai past simple untuk pekerjaan kemarin.' },
      minutes: 35,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: stand-up tim Maya', summary: 'Membaca teks tentang rapat stand-up',
          text: "Maya's team has a stand-up meeting every morning at 9:30. It is short: about fifteen minutes. Each person answers three questions. What did you do yesterday? What are you doing today? Do you have any blockers?\n\nToday, Raka speaks first. \"Yesterday, I fixed a bug on the login page. Today, I'm working on the payment page. I have one blocker. I'm waiting for the new API from Lena.\"\n\nLena says, \"The API is almost done. I can send it after lunch.\"",
          glossary: [{ en: 'stand-up meeting', id: 'rapat singkat harian (biasanya sambil berdiri)' }, { en: 'blocker', id: 'kendala' }, { en: 'payment page', id: 'halaman pembayaran' }, { en: 'API', id: 'antarmuka untuk menghubungkan aplikasi' }],
          questions: [
            { q: 'How long is the stand-up?', options: ['About five minutes', 'About fifteen minutes', 'About one hour'], answer: 1, explain: 'Teks: "It is short: about fifteen minutes."' },
            { q: 'What did Raka do yesterday?', options: ['He fixed a bug', 'He finished the payment page', 'He wrote the API'], answer: 0, explain: 'Raka: "Yesterday, I fixed a bug on the login page."' },
            { q: "What is Raka's blocker?", options: ['He is waiting for the API', 'He is sick', 'He has no laptop'], answer: 0, explain: 'Raka: "I\'m waiting for the new API from Lena."' },
            { q: 'When can Lena send the API?', options: ['This morning', 'After lunch', 'Tomorrow'], answer: 1, explain: 'Lena: "I can send it after lunch."' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u2-01', 'u2-02', 'u2-03', 'u2-04', 'u2-05'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: past simple beraturan (-ed)',
          note: 'Past simple dipakai untuk pekerjaan yang sudah selesai, misalnya kemarin.\nKata kerja beraturan ditambah -ed: fix menjadi fixed, finish menjadi finished, test menjadi tested, update menjadi updated.\nBentuknya sama untuk semua subjek: I fixed, she fixed, we fixed.\nKata penanda waktu: yesterday, last week, last night.',
          examples: [{ en: 'Yesterday, I fixed a bug.', id: 'Kemarin saya memperbaiki bug.' }, { en: 'Lena finished the API last week.', id: 'Lena menyelesaikan API minggu lalu.' }, { en: 'We tested the login page yesterday.', id: 'Kami mengetes halaman login kemarin.' }],
          exercises: [
            { kind: 'mcq', q: 'Yesterday, I ___ the login page.', options: ['update', 'updated', 'updating'], answer: 1, explain: 'Yesterday menandai masa lampau: update menjadi updated.' },
            { kind: 'mcq', q: 'Tom ___ the app last night.', options: ['tested', 'tests', 'testing'], answer: 0, explain: 'Last night menandai masa lampau: tested.' },
            { kind: 'mcq', q: 'Which sentence is about the past?', options: ["I'm fixing the bug.", 'I fixed the bug.', 'I fix bugs every day.'], answer: 1, explain: 'Fixed adalah past simple. Kalimat lain tentang sekarang atau kebiasaan.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['We', 'finished', 'the', 'task', 'yesterday'], answer: 'We finished the task yesterday.', explain: 'Subjek + kata kerja lampau + objek + keterangan waktu.' },
            { kind: 'type', prompt: 'Yesterday, she ___ the report.', hint: 'Kata kerja: finish', answer: 'finished', explain: 'Finish adalah kata kerja beraturan: finished.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: update stand-up pertamamu', summary: 'Menyampaikan update stand-up',
          task: { id: 'Sampaikan update stand-up-mu: kemarin, hari ini, kendala. Boleh memakai pekerjaan fiktif.' },
          question: 'Give your stand-up update: yesterday, today, and blockers.',
          prepSeconds: 30, answerSeconds: 45,
          structure: ['Yesterday, I ...', "Today, I'm working on ...", "Blockers: No blockers, atau I'm waiting for ..."],
          phrases: ['Yesterday, I fixed ...', 'Yesterday, I finished ...', "Today, I'm working on ...", 'No blockers.', "I'm waiting for ..."],
          rubric: [{ text: 'Saya menyebut kemarin, hari ini, dan kendala.' }, { text: 'Saya memakai kata kerja -ed untuk kemarin.' }, { text: 'Update saya singkat, kurang dari satu menit.' }],
          model: "Yesterday, I fixed a bug on the search page. Today, I'm working on the profile page. No blockers for me." },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca ulang teks yang sudah dikenal dengan lebih cepat',
          text: "Maya's team has a stand-up meeting every morning at 9:30. It is short: about fifteen minutes. Each person answers three questions. What did you do yesterday? What are you doing today? Do you have any blockers?",
          questions: [{ q: 'What time is the stand-up?', options: ['9:00', '9:30', '10:30'], answer: 1, explain: 'Teks: "every morning at 9:30".' }] }
      ]
    },

    /* ---------- Sesi 2 ---------- */
    {
      title: 'Listening to the team',
      goal: { id: 'Mendengar update rekan dan memakai present continuous untuk pekerjaan hari ini.' },
      minutes: 35,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: stand-up pagi ini', summary: 'Mendengar update stand-up tim',
          lines: [
            { who: 'Maya', text: "Good morning, everyone. Let's start. Tom, you go first." },
            { who: 'Tom', text: "Sure. Yesterday, I tested the new search page. I found two bugs. Today, I'm writing the test report. No blockers." },
            { who: 'Maya', text: 'Thanks, Tom. Lena?' },
            { who: 'Lena', text: "Yesterday, I worked on the API. It's almost done. Today, I'm fixing the last error. I need help with the database. Maya, can you check it with me after the stand-up?" },
            { who: 'Maya', text: "Yes, of course. Great work, everyone. That's all for today!" }
          ],
          questions: [
            { q: 'What did Tom find yesterday?', options: ['Two bugs', 'Two new pages', 'Two reports'], answer: 0, explain: 'Tom: "I found two bugs."' },
            { q: 'What is Tom doing today?', options: ['Testing the search page', 'Writing the test report', 'Fixing the API'], answer: 1, explain: 'Tom: "Today, I\'m writing the test report." Mengetes halaman pencarian adalah pekerjaan kemarin.' },
            { q: 'What does Lena need help with?', options: ['The database', 'The search page', 'The test report'], answer: 0, explain: 'Lena: "I need help with the database."' },
            { q: 'Who will help Lena?', options: ['Tom', 'Raka', 'Maya'], answer: 2, explain: 'Lena bertanya kepada Maya, dan Maya menjawab "Yes, of course."' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u2-06', 'u2-07', 'u2-08', 'u2-09', 'u2-10'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: am/is/are + -ing untuk hari ini',
          note: 'Present continuous dipakai untuk pekerjaan yang sedang atau akan dikerjakan hari ini.\nBentuk: am/is/are + kata kerja -ing.\nI\'m working on the payment page. She\'s fixing the API. We\'re testing the app.\nDalam stand-up: bagian kemarin memakai past simple, bagian hari ini memakai present continuous.',
          examples: [{ en: "Today, I'm working on the payment page.", id: 'Hari ini saya mengerjakan halaman pembayaran.' }, { en: "Lena is fixing the last error.", id: 'Lena sedang memperbaiki error terakhir.' }, { en: "We're testing the new version.", id: 'Kami sedang mengetes versi baru.' }],
          exercises: [
            { kind: 'mcq', q: 'Today, I ___ on the profile page.', options: ['work', 'am working', 'worked'], answer: 1, explain: 'Untuk pekerjaan hari ini dalam stand-up: am + working.' },
            { kind: 'mcq', q: 'Lena ___ the last error now.', options: ['is fixing', 'fixing', 'fix'], answer: 0, explain: 'Now berarti sedang terjadi: is + fixing. Tanpa is, kalimatnya salah.' },
            { kind: 'mcq', q: 'Choose the best stand-up update.', options: ["Yesterday, I'm testing the app. Today, I tested the report.", "Yesterday, I tested the app. Today, I'm writing the report.", 'Yesterday, I test the app. Today, I write the report yesterday.'], answer: 1, explain: 'Kemarin memakai past simple (tested), hari ini memakai present continuous (I\'m writing).' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['She', 'is', 'reviewing', 'my', 'pull', 'request'], answer: 'She is reviewing my pull request.', explain: 'Subjek + is + kata kerja -ing + objek.' },
            { kind: 'type', prompt: 'We ___ testing the new version today.', answer: 'are', explain: 'Subjek we memakai are dalam present continuous.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: minta bantuan', summary: 'Meminta bantuan saat stand-up',
          task: { id: 'Kamu punya kendala. Jelaskan masalahnya dalam satu kalimat, lalu minta bantuan kepada satu rekan dengan menyebut namanya.' },
          question: 'You have a problem with the tests. Ask a colleague for help.',
          prepSeconds: 30, answerSeconds: 40,
          structure: ['Kendala: I have one blocker. / I need help with ...', 'Permintaan: nama rekan + can you ...?', 'Kapan: after the stand-up / this afternoon'],
          phrases: ['I need help with ...', 'Tom, can you check it with me?', 'after the stand-up', 'this afternoon'],
          rubric: [{ text: 'Saya menjelaskan kendalanya dengan jelas.' }, { text: 'Saya menyebut nama orang yang saya mintai bantuan.' }, { text: 'Saya menyebut kapan kami bisa bekerja sama.' }],
          model: 'I have one blocker. I need help with the tests. Tom, can you check them with me after the stand-up?' },
        { type: 'review', strand: 'fluency', title: 'Ulang cepat kartu', summary: 'Mengingat kartu secepat mungkin',
          intro: { id: 'Jawab secepat mungkin. Mengingat dengan cepat adalah bagian dari kelancaran.' }, max: 12 }
      ]
    },

    /* ---------- Sesi 3 ---------- */
    {
      title: 'Written stand-up',
      goal: { id: 'Membaca update stand-up tertulis, lalu menulis update-mu sendiri.' },
      minutes: 40,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: kanal #daily-standup', summary: 'Membaca update tertulis di chat',
          text: '#daily-standup\n\nTom: Yesterday: tested the search page, found two bugs. Today: writing the test report. Blockers: none.\n\nLena: Yesterday: worked on the API. Today: fixing the last error. Blockers: I need access to the test database.\n\nRaka: Yesterday: fixed the login bug and opened a pull request. Today: working on the payment page. Blockers: waiting for a review of my pull request.',
          glossary: [{ en: 'access', id: 'akses (izin masuk)' }, { en: 'none', id: 'tidak ada' }, { en: 'test database', id: 'basis data untuk pengujian' }],
          questions: [
            { q: 'What does Lena need?', options: ['Access to the test database', 'A new laptop', 'A review'], answer: 0, explain: 'Lena: "I need access to the test database."' },
            { q: 'Who opened a pull request?', options: ['Tom', 'Lena', 'Raka'], answer: 2, explain: 'Raka: "opened a pull request".' },
            { q: 'Who has no blockers?', options: ['Tom', 'Lena', 'Raka'], answer: 0, explain: 'Tom menulis "Blockers: none."' }
          ] },
        { type: 'dictation', strand: 'focus', title: 'Dikte', summary: 'Dikte kalimat stand-up',
          items: [{ text: 'I fixed a bug yesterday.' }, { text: "Today, I'm working on the tests." }, { text: 'I have one blocker.' }, { text: 'Can you review my code?' }, { text: "That's all from me." }] },
        { type: 'write', strand: 'output', ref: 'writing', title: 'Menulis: update stand-up', summary: 'Menulis update stand-up tertulis',
          intro: { id: 'Di chat, orang sering menghapus subjek (Yesterday: fixed the bug). Untuk latihan ini, tulis kalimat lengkap dengan subjek.' } },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: pekerjaanmu minggu ini', summary: 'Bicara tiga kali dengan waktu menyusut',
          topic: 'Describe your work this week.',
          prompts: ['one thing you finished', 'what you are working on now', 'one problem or blocker'],
          times: [120, 90, 60] }
      ]
    },

    /* ---------- Sesi 4 ---------- */
    {
      title: 'Problems and deadlines',
      goal: { id: 'Memakai past simple tidak beraturan dan membicarakan tenggat, lalu latihan wawancara.' },
      minutes: 40,
      steps: [
        { type: 'gap', strand: 'input', title: 'Dengar dan isi: update Raka', summary: 'Mendengar dan mengisi kata yang hilang',
          text: "Yesterday, I {{finished}} the login page. Today, I'm working on the {{payment}} page. I have one {{blocker}}. I'm waiting for a {{review}}. The deadline is {{Friday}}.",
          explain: 'Perhatikan bunyi -ed di finished: terdengar seperti /t/.' },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Empat kartu kosakata baru', cards: ['u2-11', 'u2-12', 'u2-13', 'u2-14'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: past simple tidak beraturan',
          note: 'Beberapa kata kerja yang sering muncul di stand-up tidak memakai -ed.\ndo menjadi did, have menjadi had, write menjadi wrote, make menjadi made, find menjadi found, send menjadi sent.\nKalimat negatif lampau: didn\'t + kata kerja dasar. I didn\'t finish the report. (bukan didn\'t finished)',
          examples: [{ en: 'Tom found two bugs yesterday.', id: 'Tom menemukan dua bug kemarin.' }, { en: 'I wrote the test report.', id: 'Saya menulis laporan pengujian.' }, { en: "We didn't have time for the review.", id: 'Kami tidak sempat melakukan review.' }],
          exercises: [
            { kind: 'mcq', q: 'Yesterday, I ___ the test report.', options: ['write', 'wrote', 'writed'], answer: 1, explain: 'Write tidak beraturan: bentuk lampaunya wrote.' },
            { kind: 'mcq', q: 'We ___ a short meeting yesterday.', options: ['had', 'haved', 'has'], answer: 0, explain: 'Have tidak beraturan: bentuk lampaunya had.' },
            { kind: 'mcq', q: 'I ___ finish the task yesterday.', options: ["don't", "didn't", "doesn't"], answer: 1, explain: "Negatif masa lampau memakai didn't + kata kerja dasar." },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['Tom', 'found', 'two', 'bugs', 'yesterday'], answer: 'Tom found two bugs yesterday.', explain: 'Found adalah bentuk lampau find.' },
            { kind: 'type', prompt: 'Yesterday, Lena ___ me the API.', hint: 'Kata kerja: send (tidak beraturan)', answer: 'sent', explain: 'Send tidak beraturan: bentuk lampaunya sent.' }
          ] },
        { type: 'interview', strand: 'output', ref: 'interview', title: 'Simulasi wawancara', summary: 'Menceritakan proyek terakhir' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: proyek terakhirmu', summary: 'Bicara tiga kali dengan waktu menyusut',
          topic: 'Tell a friend about your last project.',
          prompts: ['what the project was', 'your role', 'one problem and how you fixed it'] }
      ]
    },

    /* ---------- Sesi 5 ---------- */
    {
      title: 'Are we on track?',
      goal: { id: 'Mengulang isi unit: mendengar, shadowing, mengulang kartu, dan memperbaiki tulisan.' },
      minutes: 40,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: Maya bertanya soal jadwal', summary: 'Mendengar percakapan tentang tenggat',
          lines: [
            { who: 'Maya', text: 'Raka, how is the payment page?' },
            { who: 'Raka', text: "It's almost done. I finished the design part yesterday. Today, I'm testing it on different phones." },
            { who: 'Maya', text: 'Great. Are we on track for Friday?' },
            { who: 'Raka', text: "Yes, I think so. But I'm still waiting for a review of my pull request." },
            { who: 'Maya', text: 'OK. I can review it this afternoon.' },
            { who: 'Raka', text: 'Thank you!' }
          ],
          questions: [
            { q: 'What did Raka finish yesterday?', options: ['The design part', 'The tests', 'The API'], answer: 0, explain: 'Raka: "I finished the design part yesterday."' },
            { q: 'What is Raka doing today?', options: ['Testing on different phones', 'Writing the API', 'Fixing the login page'], answer: 0, explain: 'Raka: "Today, I\'m testing it on different phones."' },
            { q: 'When will Maya review the pull request?', options: ['This morning', 'This afternoon', 'On Friday'], answer: 1, explain: 'Maya: "I can review it this afternoon."' }
          ] },
        { type: 'shadow', strand: 'focus', ref: 'shadowing', title: 'Shadowing: update stand-up', summary: 'Shadowing bertahap dan rekam diri' },
        { type: 'review', strand: 'focus', title: 'Ulang kartu', summary: 'Mengulang kartu yang jatuh tempo', max: 20 },
        { type: 'write', strand: 'output', ref: 'writing', revise: true, title: 'Perbaiki update stand-up-mu', summary: 'Memperbaiki tulisan dari sesi 3',
          intro: { id: 'Baca lagi update-mu dari sesi 3. Periksa bentuk kata kerja: lampau untuk kemarin, -ing untuk hari ini.' } },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca cepat teks dengan kata yang sudah dikenal',
          text: 'Every morning, the team has a stand-up. Tom talks about tests. Lena talks about the API. Raka talks about the web pages. Each update is short. They say what they did yesterday. They say what they are doing today. They also talk about blockers. The meeting ends in fifteen minutes.',
          questions: [{ q: 'What does Tom talk about?', options: ['Tests', 'The API', 'Web pages'], answer: 0, explain: 'Teks: "Tom talks about tests."' }] }
      ]
    }
  ],

  assessment: {
    questions: [
      { skill: 'reading', passage: 'Yesterday: updated the profile page. Today: writing tests. Blockers: none.', q: 'What is the person doing today?', options: ['Updating the profile page', 'Writing tests', 'Waiting for a review'], answer: 1, explain: 'Bagian Today: "writing tests". Updated adalah pekerjaan kemarin.' },
      { skill: 'reading', passage: "Sorry, I can't join the stand-up today. I have a doctor's appointment. My update is in the chat.", q: "Where is the person's update?", options: ['In an email', 'In the chat', 'In the next meeting'], answer: 1, explain: 'Teks: "My update is in the chat."' },
      { skill: 'reading', passage: 'The release is on track for Friday. We only need one more review.', q: 'What does the team still need?', options: ['One more review', 'A new deadline', 'More developers'], answer: 0, explain: 'Teks: "We only need one more review."' },
      { skill: 'listening', audio: 'Yesterday, I fixed two bugs in the search page.', q: 'How many bugs did the speaker fix?', options: ['One', 'Two', 'Three'], answer: 1, explain: 'Pembicara berkata "two bugs".' },
      { skill: 'listening', audio: "Today, I'm working on the payment page.", q: 'What is the speaker working on today?', options: ['The payment page', 'The login page', 'The search page'], answer: 0, explain: 'Pembicara berkata "the payment page".' },
      { skill: 'listening', audio: "I have one blocker. I'm waiting for the new API.", q: 'What is the speaker waiting for?', options: ['A review', 'The new API', 'A new laptop'], answer: 1, explain: 'Pembicara berkata "I\'m waiting for the new API."' },
      { skill: 'grammar', q: 'Yesterday, we ___ the new version.', options: ['test', 'tested', 'testing'], answer: 1, explain: 'Yesterday memerlukan past simple: tested.' },
      { skill: 'grammar', q: 'Right now, Lena ___ the database.', options: ['checks', 'is checking', 'checked'], answer: 1, explain: 'Right now berarti sedang terjadi: is checking.' },
      { skill: 'grammar', q: "I ___ finish the report yesterday. I'll finish it today.", options: ["don't", "didn't", "wasn't"], answer: 1, explain: "Negatif masa lampau dengan kata kerja: didn't + kata kerja dasar." },
      { skill: 'vocab', kind: 'type', prompt: "I have one ___. I'm waiting for the API.", hint: 'Arti: kendala', answer: 'blocker', explain: 'Blocker berarti kendala yang menghambat pekerjaan.' },
      { skill: 'vocab', kind: 'type', prompt: 'The ___ is Friday, so we need to finish this week.', hint: 'Arti: tenggat waktu', answer: 'deadline', explain: 'Deadline berarti tenggat waktu.' },
      { skill: 'vocab', kind: 'type', prompt: 'Can you ___ my pull request?', hint: 'Arti: memeriksa', answer: 'review', explain: 'Review berarti memeriksa, misalnya kode atau dokumen.' }
    ]
  }
});
