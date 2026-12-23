/*
 * Tes penempatan A1 sampai B1. Draf orisinal; perlu diperiksa pengajar manusia.
 * Skema soal: {id, level: 'A1'|'A2'|'B1', skill: 'reading'|'grammar'|'listening', passage?, audio?, q, options[], answer, explain}
 */
Dojo.content.setPlacement({
  questions: [
    /* ---------- A1 ---------- */
    { id: 'p01', level: 'A1', skill: 'grammar', q: 'My name ___ Dina.', options: ['is', 'am', 'are'], answer: 0,
      explain: 'Subjek "my name" adalah satu hal (sama dengan it), jadi memakai is.' },
    { id: 'p02', level: 'A1', skill: 'grammar', q: '___ you a developer?', options: ['Are', 'Is', 'Do'], answer: 0,
      explain: 'Pertanyaan dengan be untuk subjek you memakai Are di depan: Are you ...?' },
    { id: 'p03', level: 'A1', skill: 'reading',
      passage: "Hi, I'm Tom. I'm a tester. I work in Jakarta. I go to the office on Monday and Friday.",
      q: 'When does Tom go to the office?', options: ['Every day', 'On Monday and Friday', 'On Monday only'], answer: 1,
      explain: 'Teks menyebut "on Monday and Friday", jadi dua hari, bukan setiap hari.' },
    { id: 'p04', level: 'A1', skill: 'reading',
      passage: 'Meeting today: 10:00, room 3. Please bring your laptop.',
      q: 'What should you bring?', options: ['A laptop', 'A phone', 'A book'], answer: 0,
      explain: '"Please bring your laptop" berarti tolong bawa laptopmu.' },
    { id: 'p05', level: 'A1', skill: 'listening', audio: "Hello, my name is Sara. I'm a designer.",
      q: "What is Sara's job?", options: ['Developer', 'Designer', 'Manager'], answer: 1,
      explain: 'Sara berkata "I\'m a designer", artinya pekerjaannya desainer.' },
    { id: 'p06', level: 'A1', skill: 'listening', audio: "The meeting is at nine o'clock.",
      q: 'What time is the meeting?', options: ['9:00', '5:00', '10:00'], answer: 0,
      explain: '"Nine o\'clock" berarti pukul 9.00.' },

    /* ---------- A2 ---------- */
    { id: 'p07', level: 'A2', skill: 'grammar', q: 'Yesterday I ___ a bug in the login page.', options: ['fix', 'fixed', 'fixing'], answer: 1,
      explain: 'Yesterday menandai masa lampau, jadi memakai past simple: fixed.' },
    { id: 'p08', level: 'A2', skill: 'grammar', q: 'She ___ on the new app right now.', options: ['works', 'is working', 'worked'], answer: 1,
      explain: '"Right now" berarti sedang terjadi, jadi memakai present continuous: is working.' },
    { id: 'p09', level: 'A2', skill: 'reading',
      passage: 'Hi Ben,\nThe client wants to move our call from Tuesday to Thursday. Is 2 p.m. OK for you?\nThanks,\nLina',
      q: 'Why is Lina writing?', options: ['To change the day of a call', 'To cancel a project', 'To ask for a new laptop'], answer: 0,
      explain: '"Move our call from Tuesday to Thursday" berarti memindahkan hari panggilan.' },
    { id: 'p10', level: 'A2', skill: 'reading',
      passage: 'Release notes: Version 2.1 fixes the slow search. Dark mode will come in the next version.',
      q: 'What is in version 2.1?', options: ['Dark mode', 'A faster search', 'A new login page'], answer: 1,
      explain: 'Versi 2.1 memperbaiki pencarian yang lambat, jadi pencarian menjadi lebih cepat. Dark mode baru ada di versi berikutnya.' },
    { id: 'p11', level: 'A2', skill: 'listening',
      audio: "I can't join the stand-up today because I have a doctor's appointment. I'll send my update in the chat.",
      q: 'How will the speaker share the update?', options: ['In the chat', 'In an email', "In tomorrow's meeting"], answer: 0,
      explain: 'Pembicara berkata "I\'ll send my update in the chat".' },
    { id: 'p12', level: 'A2', skill: 'listening',
      audio: 'The new version was ready on Monday, but we found two bugs, so we will release it on Wednesday.',
      q: 'When is the release now?', options: ['Monday', 'Tuesday', 'Wednesday'], answer: 2,
      explain: 'Versinya siap hari Senin, tetapi karena ada dua bug, rilisnya hari Rabu (Wednesday).' },

    /* ---------- B1 ---------- */
    { id: 'p13', level: 'B1', skill: 'grammar', q: 'I have worked here ___ 2022.', options: ['since', 'for', 'from'], answer: 0,
      explain: 'Present perfect dengan titik awal waktu (tahun, tanggal) memakai since. For dipakai untuk lamanya waktu, misalnya for two years.' },
    { id: 'p14', level: 'B1', skill: 'grammar', q: 'If the tests pass, we ___ the app tonight.', options: ['will deploy', 'would deploy', 'deployed'], answer: 0,
      explain: 'Kalimat pengandaian yang mungkin terjadi (first conditional): If + present simple, will + kata kerja dasar.' },
    { id: 'p15', level: 'B1', skill: 'reading',
      passage: 'We decided to keep the old payment system for one more month. The new system works well in testing, but the bank has not approved it yet. We will switch as soon as we get approval.',
      q: 'Why is the team keeping the old system?', options: ['The new system failed in testing', "They are waiting for the bank's approval", 'The old system is cheaper'], answer: 1,
      explain: 'Sistem baru berjalan baik saat diuji, tetapi bank belum menyetujuinya ("has not approved it yet").' },
    { id: 'p16', level: 'B1', skill: 'reading',
      passage: 'Please do not merge directly into the main branch. Open a pull request and ask at least one person to review it. Small changes are easier to review, so keep pull requests short.',
      q: 'What does the writer suggest?', options: ['Merging small changes directly into main', 'Keeping pull requests small', 'Reviewing your own pull request'], answer: 1,
      explain: 'Penulis menyarankan "keep pull requests short" karena perubahan kecil lebih mudah diperiksa.' },
    { id: 'p17', level: 'B1', skill: 'listening',
      audio: 'Thanks for the demo. Overall we like the design, but the checkout takes too many steps. Could you reduce it to three steps before our next meeting?',
      q: 'What does the client want?', options: ['A new design', 'Fewer steps in the checkout', 'An earlier meeting'], answer: 1,
      explain: 'Klien menyukai desainnya, tetapi meminta proses checkout dikurangi menjadi tiga langkah.' },
    { id: 'p18', level: 'B1', skill: 'listening',
      audio: 'Our server costs went up by thirty percent last month. Most of that came from old test environments that nobody turned off. From now on, please delete test environments when you finish.',
      q: 'What caused most of the extra cost?', options: ['More users', 'Unused test environments', 'A new server'], answer: 1,
      explain: 'Sebagian besar biaya berasal dari lingkungan uji lama yang tidak dimatikan ("nobody turned off").' }
  ]
});
