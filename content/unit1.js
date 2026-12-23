/*
 * Unit 1 (A1): Memperkenalkan diri di kantor.
 * DRAF orisinal. Perlu diperiksa pengajar manusia sebelum dipakai luas.
 * Semua nama orang dan tempat kerja fiktif.
 */
Dojo.content.addUnit({
  id: 'u1',
  order: 1,
  level: 'A1',
  draft: true,
  title: { id: 'Unit 1: Memperkenalkan diri di kantor', en: 'Unit 1: Introducing yourself at work' },
  scenario: { id: 'Hari pertama di tim baru: berkenalan, bertanya pada rekan, dan menulis pesan perkenalan di chat tim.', en: 'Your first day on a new team.' },

  cando: [
    { id: 'u1-cd-s', skill: 'speaking', text: { id: 'Saya bisa memperkenalkan diri (nama, peran, tim, asal) dengan kalimat sederhana.', en: 'I can introduce myself with simple sentences.' } },
    { id: 'u1-cd-l', skill: 'listening', text: { id: 'Saya bisa menangkap nama, pekerjaan, dan asal rekan yang berbicara pelan dan jelas.', en: 'I can catch names, jobs, and places when people speak slowly.' } },
    { id: 'u1-cd-r', skill: 'reading', text: { id: 'Saya bisa membaca pesan perkenalan singkat dan menemukan informasi dasar.', en: 'I can read short introductions and find basic information.' } },
    { id: 'u1-cd-w', skill: 'writing', text: { id: 'Saya bisa menulis pesan perkenalan singkat di chat tim.', en: 'I can write a short introduction message in a team chat.' } }
  ],

  cards: [
    { id: 'u1-01', en: 'Nice to meet you.', meaning: 'Senang berkenalan denganmu.', example: "Hi, I'm Raka. Nice to meet you.", cloze: { text: "Hi, I'm Raka. Nice to ___ you.", answer: 'meet', hint: 'Arti: bertemu (pertama kali)' } },
    { id: 'u1-02', en: "I'm new here.", meaning: 'Saya orang baru di sini.', example: "Hello, everyone. I'm new here.", cloze: { text: "Hello, everyone. I'm ___ here.", answer: 'new' } },
    { id: 'u1-03', en: 'front-end developer', meaning: 'pengembang bagian tampilan (front-end)', example: "I'm a front-end developer.", cloze: { text: "I'm a front-end ___.", answer: ['developer', 'engineer'] } },
    { id: 'u1-04', en: 'work on (a project)', meaning: 'mengerjakan (proyek, aplikasi)', example: 'I work on the mobile app.', cloze: { text: 'I work ___ the mobile app.', answer: 'on' } },
    { id: 'u1-05', en: 'team lead', meaning: 'ketua tim', example: 'Maya is our team lead.', cloze: { text: 'Maya is our team ___.', answer: ['lead', 'leader'] } },
    { id: 'u1-06', en: "I'm from ...", meaning: 'Saya berasal dari ...', example: "I'm from Indonesia.", cloze: { text: "I'm ___ Indonesia.", answer: 'from' } },
    { id: 'u1-07', en: 'I live in ...', meaning: 'Saya tinggal di ...', example: 'I live in Jakarta.', cloze: { text: 'I ___ in Jakarta.', answer: 'live', hint: 'Arti: tinggal' } },
    { id: 'u1-08', en: 'colleague', meaning: 'rekan kerja', example: 'This is my colleague, Tom.', cloze: { text: 'This is my ___, Tom.', answer: ['colleague', 'coworker'] } },
    { id: 'u1-09', en: 'What do you do?', meaning: 'Apa pekerjaanmu?', example: "What do you do? I'm a tester.", cloze: { text: "What do you ___? I'm a tester.", answer: 'do' } },
    { id: 'u1-10', en: 'Welcome to the team!', meaning: 'Selamat bergabung di tim!', example: 'Welcome to the team, Raka!', cloze: { text: 'Welcome to the ___, Raka!', answer: 'team', hint: 'Arti: tim' } },
    { id: 'u1-11', en: 'Let me know if you need help.', meaning: 'Kabari saya kalau kamu butuh bantuan.', example: 'Let me know if you need help.', cloze: { text: 'Let me ___ if you need help.', answer: 'know' } },
    { id: 'u1-12', en: 'work from home', meaning: 'bekerja dari rumah', example: 'I work from home on Fridays.', cloze: { text: 'I work from ___ on Fridays.', answer: 'home' } },
    { id: 'u1-13', en: 'first day', meaning: 'hari pertama', example: 'Today is my first day.', cloze: { text: 'Today is my first ___.', answer: 'day' } },
    { id: 'u1-14', en: 'See you at lunch.', meaning: 'Sampai ketemu saat makan siang.', example: 'See you at lunch.', cloze: { text: 'See you at ___.', answer: 'lunch', hint: 'Arti: makan siang' } }
  ],

  writing: {
    id: 'u1-w',
    task: { id: 'Tulis pesan perkenalan untuk kanal chat tim pada hari pertamamu. Boleh memakai nama samaran dan kota fiktif.' },
    situation: { id: 'Kanal: #team-mobile. Pembaca: rekan satu tim.' },
    minWords: 30, maxWords: 70,
    frame: ['Salam untuk semua orang', 'Nama dan peran', 'Tim atau proyek yang kamu kerjakan', 'Asal atau kota tempat tinggal', 'Penutup ramah (dan tawaran bantuan bila mau)'],
    phrases: ['Hi everyone,', 'My name is', "I'm a", 'I work on', "I'm from", 'I live in', 'Nice to meet you all!', 'Let me know if you need help.'],
    rubric: [
      { text: 'Ada salam pembuka untuk semua orang.' },
      { text: 'Menyebut nama dan peran.' },
      { text: 'Menyebut tim atau proyek.' },
      { text: 'Memakai am, is, atau are dengan benar.' },
      { text: 'Ada penutup yang ramah.' }
    ],
    model: "Hi everyone,\nMy name is Raka. I'm a front-end developer, and today is my first day. I work on the mobile app with Maya, Tom, and Lena. I'm from Bandung, but I live in Jakarta now. Nice to meet you all! Let me know if you need help with the screens.",
    modelNotes: { id: 'Perhatikan: kalimat pendek, satu informasi per kalimat, dan penutup yang ramah.' }
  },

  shadowing: {
    title: 'Self-introduction',
    lines: ["Hi, I'm Raka.", "I'm a front-end developer.", 'I work on the mobile app.', "I'm from Bandung, but I live in Jakarta.", 'Nice to meet you!'],
    tips: { id: 'Tekan kata yang membawa informasi: Raka, front-end, mobile app, Bandung, Jakarta. Kata seperti a, the, dan on diucapkan cepat dan ringan.' }
  },

  interview: {
    question: 'Tell me about yourself.',
    prepSeconds: 30, answerSeconds: 60,
    structure: ['Nama dan peran sekarang', 'Teknologi atau proyek yang kamu kerjakan', 'Satu hal yang kamu suka dari pekerjaanmu, dengan alasan (because)'],
    phrases: ["My name is ...", "I'm a ... developer.", 'I work with ...', 'Right now, I work on ...', 'I like my job because ...'],
    rubric: [
      { text: 'Saya mulai dengan nama dan peran.' },
      { text: 'Saya menyebut satu teknologi atau proyek.' },
      { text: 'Saya memberi satu alasan dengan because.' },
      { text: 'Saya terus berbicara sampai waktu hampir habis.' }
    ],
    model: "My name is Raka. I'm a front-end developer. I work with JavaScript and React. Right now, I work on a mobile app for online shopping. I like my job because I can see my work on the screen every day.",
    modelNotes: { id: 'Untuk A1, jawaban lima kalimat pendek sudah cukup. Di wawancara sungguhan, siapkan satu contoh proyek yang bisa kamu ceritakan.' }
  },

  sessions: [
    /* ---------- Sesi 1 ---------- */
    {
      title: "Hello, I'm new here",
      goal: { id: 'Memahami teks perkenalan sederhana dan memakai am, is, are.' },
      minutes: 35,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: Hari pertama Raka', summary: 'Membaca teks pendek tentang hari pertama di kantor',
          text: "Today is Raka's first day at work. He is a front-end developer. He is from Bandung.\n\nHis team lead is Maya. She is friendly. The team works on a mobile app.\n\nMaya says, \"Welcome to the team!\" Raka says, \"Thank you. Nice to meet you.\"",
          glossary: [{ en: 'first day', id: 'hari pertama' }, { en: 'team lead', id: 'ketua tim' }, { en: 'friendly', id: 'ramah' }, { en: 'mobile app', id: 'aplikasi HP' }],
          questions: [
            { q: "What is Raka's job?", options: ['Team lead', 'Front-end developer', 'Tester'], answer: 1, explain: 'Teks: "He is a front-end developer."' },
            { q: 'Who is Maya?', options: ["Raka's team lead", 'A new developer', 'A client'], answer: 0, explain: 'Teks: "His team lead is Maya." His merujuk ke Raka.' },
            { q: 'What does the team work on?', options: ['A website', 'A mobile app', 'A game'], answer: 1, explain: 'Teks: "The team works on a mobile app."' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u1-01', 'u1-02', 'u1-03', 'u1-04', 'u1-05'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: am, is, are',
          note: 'Kata kerja be menghubungkan subjek dengan keterangannya.\nI memakai am. He, she, it, atau satu orang memakai is. You, we, they, atau beberapa orang memakai are.\nBentuk singkat lebih umum di percakapan dan chat: I\'m, you\'re, he\'s, she\'s, we\'re, they\'re.',
          examples: [{ en: "I'm a developer.", id: 'Saya developer.' }, { en: 'She is our team lead.', id: 'Dia ketua tim kami.' }, { en: 'We are on the mobile team.', id: 'Kami di tim mobile.' }],
          exercises: [
            { kind: 'mcq', q: 'I ___ a front-end developer.', options: ['am', 'is', 'are'], answer: 0, explain: 'Subjek I selalu memakai am.' },
            { kind: 'mcq', q: 'Maya ___ our team lead.', options: ['am', 'is', 'are'], answer: 1, explain: 'Maya adalah satu orang (she), jadi memakai is.' },
            { kind: 'mcq', q: 'Raka and Maya ___ on the same team.', options: ['is', 'am', 'are'], answer: 2, explain: 'Raka and Maya adalah dua orang (they), jadi memakai are.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['She', 'is', 'from', 'Bandung'], answer: 'She is from Bandung.', explain: 'Pola dasar: subjek + be + keterangan.' },
            { kind: 'type', prompt: 'We ___ new here.', answer: 'are', explain: 'Subjek we memakai are.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: perkenalkan dirimu', summary: 'Memperkenalkan diri secara lisan',
          task: { id: 'Perkenalkan dirimu kepada tim baru dalam tiga sampai lima kalimat. Boleh memakai nama samaran.' },
          question: 'Introduce yourself to your new team.',
          prepSeconds: 30, answerSeconds: 45,
          structure: ['Salam dan nama', 'Peran (pekerjaan)', 'Asal atau kota', 'Penutup: Nice to meet you.'],
          phrases: ["Hi, I'm ...", "I'm a ... developer.", "I'm from ...", 'Nice to meet you.'],
          rubric: [{ text: 'Saya menyebut nama dan peran.' }, { text: 'Saya memakai am, is, atau are dengan benar.' }, { text: 'Saya menutup dengan kalimat yang ramah.' }],
          model: "Hi, I'm Raka. I'm a front-end developer. I'm from Bandung. Today is my first day. Nice to meet you." },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca ulang teks yang sama dengan lebih cepat',
          text: "Today is Raka's first day at work. He is a front-end developer. He is from Bandung. His team lead is Maya. She is friendly. The team works on a mobile app.",
          questions: [{ q: 'Where is Raka from?', options: ['Bandung', 'Jakarta', 'Surabaya'], answer: 0, explain: 'Teks: "He is from Bandung."' }] }
      ]
    },

    /* ---------- Sesi 2 ---------- */
    {
      title: 'Meeting a colleague',
      goal: { id: 'Memahami percakapan perkenalan dan membuat pertanyaan dengan be.' },
      minutes: 35,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: Raka bertemu Tom', summary: 'Mendengar percakapan perkenalan',
          lines: [
            { who: 'Tom', text: 'Hi! Are you the new developer?' },
            { who: 'Raka', text: "Yes, I am. I'm Raka." },
            { who: 'Tom', text: "Nice to meet you, Raka. I'm Tom. I'm a tester." },
            { who: 'Raka', text: 'Nice to meet you too. Where are you from, Tom?' },
            { who: 'Tom', text: "I'm from Australia, but I live in Jakarta now." },
            { who: 'Raka', text: 'Oh, nice. What do you work on?' },
            { who: 'Tom', text: 'I test the mobile app. Let me know if you need help.' },
            { who: 'Raka', text: 'Thanks!' }
          ],
          questions: [
            { q: "What is Tom's job?", options: ['Developer', 'Tester', 'Team lead'], answer: 1, explain: 'Tom berkata "I\'m a tester."' },
            { q: 'Where does Tom live now?', options: ['In Australia', 'In Jakarta', 'In Bandung'], answer: 1, explain: 'Tom berasal dari Australia, tetapi sekarang tinggal di Jakarta: "but I live in Jakarta now."' },
            { q: 'What does Tom offer?', options: ['Help', 'Lunch', 'A laptop'], answer: 0, explain: '"Let me know if you need help" adalah tawaran bantuan.' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u1-06', 'u1-07', 'u1-08', 'u1-09', 'u1-10'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: bertanya dengan be',
          note: 'Untuk bertanya dengan be, pindahkan am, is, atau are ke depan subjek.\nYou are new. menjadi Are you new?\nDengan kata tanya: What, Where, atau Who, lalu is/are, lalu subjek.\nWhat is your name? Where are you from? Who is your team lead?',
          examples: [{ en: 'Are you a developer?', id: 'Apakah kamu developer?' }, { en: 'Where are you from?', id: 'Kamu berasal dari mana?' }, { en: 'Who is your team lead?', id: 'Siapa ketua timmu?' }],
          exercises: [
            { kind: 'mcq', q: '___ you new here?', options: ['Is', 'Are', 'Am'], answer: 1, explain: 'Subjek you memakai are. Dalam pertanyaan, are pindah ke depan.' },
            { kind: 'mcq', q: 'Where ___ Tom from?', options: ['is', 'are', 'am'], answer: 0, explain: 'Tom satu orang (he), jadi memakai is.' },
            { kind: 'order', prompt: 'Susun pertanyaannya.', words: ['Who', 'is', 'your', 'team', 'lead'], answer: 'Who is your team lead?', explain: 'Kata tanya + is + subjek.' },
            { kind: 'mcq', q: 'Choose the correct question.', options: ['What your name is?', 'What is your name?', 'What are your name?'], answer: 1, explain: 'Urutannya: What + is + your name. Name tunggal, jadi is.' },
            { kind: 'type', prompt: "___ is your manager? It's Maya.", answer: 'Who', hint: 'Kata tanya untuk orang.', explain: 'Who dipakai untuk menanyakan orang.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: ajukan pertanyaan', summary: 'Bertanya kepada rekan baru',
          task: { id: 'Kamu bertemu rekan baru. Sapa dia, lalu ajukan tiga pertanyaan: nama, asal, dan pekerjaan.' },
          question: 'You meet a new colleague. Say hello and ask three questions.',
          prepSeconds: 30, answerSeconds: 40,
          structure: ['Salam', 'Pertanyaan tentang nama', 'Pertanyaan tentang asal', 'Pertanyaan tentang pekerjaan'],
          phrases: ["What's your name?", 'Where are you from?', 'What do you do?', 'What do you work on?'],
          rubric: [{ text: 'Saya mengajukan tiga pertanyaan.' }, { text: 'Urutan kata tanya benar: kata tanya + is/are + subjek.' }, { text: 'Nada suara naik atau turun dengan jelas di akhir pertanyaan.' }],
          model: "Hi, nice to meet you. What's your name? Where are you from? And what do you work on?" },
        { type: 'review', strand: 'fluency', title: 'Ulang cepat kartu', summary: 'Mengingat kartu secepat mungkin',
          intro: { id: 'Jawab secepat mungkin. Mengingat dengan cepat adalah bagian dari kelancaran.' }, max: 10 }
      ]
    },

    /* ---------- Sesi 3 ---------- */
    {
      title: 'A message to the team',
      goal: { id: 'Membaca pesan perkenalan di chat tim, lalu menulis pesanmu sendiri.' },
      minutes: 40,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: chat tim', summary: 'Membaca pesan perkenalan di chat tim',
          text: "#team-mobile\n\nMaya: Good morning, team! Please welcome Raka. He is our new front-end developer.\n\nTom: Welcome, Raka! I'm Tom, the tester on this team.\n\nLena: Hi Raka! I'm Lena. I'm a back-end developer. I work from home on Fridays.\n\nRaka: Thank you, everyone! I'm happy to be here.",
          glossary: [{ en: 'please welcome', id: 'mari sambut' }, { en: 'back-end developer', id: 'pengembang bagian server' }, { en: 'happy to be here', id: 'senang berada di sini' }],
          questions: [
            { q: 'Who is the back-end developer?', options: ['Tom', 'Lena', 'Maya'], answer: 1, explain: 'Lena menulis "I\'m a back-end developer."' },
            { q: 'When does Lena work from home?', options: ['On Mondays', 'On Fridays', 'Every day'], answer: 1, explain: 'Lena menulis "I work from home on Fridays."' },
            { q: 'Why does Maya write the message?', options: ['To welcome Raka', 'To start a meeting', 'To ask for help'], answer: 0, explain: '"Please welcome Raka" berarti Maya menyambut anggota baru.' }
          ] },
        { type: 'dictation', strand: 'focus', title: 'Dikte', summary: 'Dikte kalimat pendek',
          items: [{ text: "I'm a front-end developer." }, { text: 'Nice to meet you.' }, { text: 'Where are you from?' }, { text: 'Maya is our team lead.' }, { text: 'I work on the mobile app.' }] },
        { type: 'write', strand: 'output', ref: 'writing', title: 'Menulis: pesan perkenalan', summary: 'Menulis pesan perkenalan di chat tim' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: perkenalkan dirimu tiga kali', summary: 'Bicara topik yang sama tiga kali, makin cepat',
          topic: 'Introduce yourself to a new team.',
          prompts: ['your name and job', 'your team and project', 'where you are from and where you live', 'one thing you like about your work'],
          times: [90, 60, 45] }
      ]
    },

    /* ---------- Sesi 4 ---------- */
    {
      title: 'Talking about work',
      goal: { id: 'Memakai present simple untuk menceritakan pekerjaan, lalu latihan wawancara pertama.' },
      minutes: 40,
      steps: [
        { type: 'gap', strand: 'input', title: 'Dengar dan isi: Maya bercerita', summary: 'Mendengar dan mengisi kata yang hilang',
          text: "Hi, I'm {{Maya}}. I'm the team {{lead}}. Our team has {{five}} people. We work on a mobile {{app}}. I work in the {{office}} from Monday to Thursday.",
          explain: 'Kata yang hilang adalah kata penting yang ditekan saat diucapkan.' },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Empat kartu kosakata baru', cards: ['u1-11', 'u1-12', 'u1-13', 'u1-14'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: I work, she works',
          note: 'Present simple dipakai untuk kebiasaan dan fakta tentang pekerjaan.\nI, you, we, they memakai kata kerja dasar: I work, they test.\nHe, she, it, atau satu orang memakai kata kerja + s: she works, he tests.\nKalimat negatif: I don\'t work, she doesn\'t work. Setelah doesn\'t, kata kerja kembali ke bentuk dasar.',
          examples: [{ en: 'I work on the mobile app.', id: 'Saya mengerjakan aplikasi mobile.' }, { en: 'Lena works from home on Fridays.', id: 'Lena bekerja dari rumah setiap Jumat.' }, { en: "Tom doesn't work on Sundays.", id: 'Tom tidak bekerja hari Minggu.' }],
          exercises: [
            { kind: 'mcq', q: 'Lena ___ from home on Fridays.', options: ['work', 'works', 'working'], answer: 1, explain: 'Lena satu orang (she), jadi kata kerja + s: works.' },
            { kind: 'mcq', q: 'We ___ on the same project.', options: ['work', 'works', 'is work'], answer: 0, explain: 'Subjek we memakai kata kerja dasar: work.' },
            { kind: 'mcq', q: 'Tom ___ work on Sundays.', options: ["don't", "doesn't", "isn't"], answer: 1, explain: "Subjek satu orang (he) memakai doesn't untuk negatif present simple." },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['She', 'tests', 'the', 'mobile', 'app'], answer: 'She tests the mobile app.', explain: 'Subjek she memakai tests (dengan -s).' },
            { kind: 'type', prompt: 'I ___ in Jakarta.', hint: 'Kata kerja: live', answer: 'live', explain: 'Subjek I memakai kata kerja dasar tanpa -s: I live.' }
          ] },
        { type: 'interview', strand: 'output', ref: 'interview', title: 'Simulasi wawancara', summary: 'Menjawab "Tell me about yourself"' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: ceritakan timmu', summary: 'Bicara tiga kali dengan waktu menyusut',
          topic: 'Tell a friend about your new team.',
          prompts: ['who is on the team', 'what the team works on', 'where and when you work'],
          times: [90, 60, 45] }
      ]
    },

    /* ---------- Sesi 5 ---------- */
    {
      title: 'Lunch with the team',
      goal: { id: 'Mengulang isi unit: mendengar, shadowing, mengulang kartu, dan memperbaiki tulisan.' },
      minutes: 40,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: ajakan makan siang', summary: 'Mendengar ajakan makan siang',
          lines: [
            { who: 'Lena', text: 'Raka, do you want to join us for lunch?' },
            { who: 'Raka', text: 'Yes, please! Where do you usually eat?' },
            { who: 'Lena', text: 'There is a small cafe near the office. The food is good and cheap.' },
            { who: 'Raka', text: 'Great. What time?' },
            { who: 'Lena', text: 'At twelve thirty. See you at lunch!' }
          ],
          questions: [
            { q: 'Where do they eat?', options: ['At a cafe near the office', 'At home', 'In the office kitchen'], answer: 0, explain: 'Lena berkata "There is a small cafe near the office."' },
            { q: 'What time is lunch?', options: ['12:00', '12:30', '1:30'], answer: 1, explain: '"Twelve thirty" berarti pukul 12.30.' },
            { q: 'What does Lena say about the food?', options: ['It is good and cheap', 'It is expensive', 'It is spicy'], answer: 0, explain: 'Lena berkata "The food is good and cheap."' }
          ] },
        { type: 'shadow', strand: 'focus', ref: 'shadowing', title: 'Shadowing: perkenalan diri', summary: 'Shadowing bertahap dan rekam diri' },
        { type: 'review', strand: 'focus', title: 'Ulang kartu', summary: 'Mengulang kartu yang jatuh tempo', max: 20 },
        { type: 'write', strand: 'output', ref: 'writing', revise: true, title: 'Perbaiki pesan perkenalanmu', summary: 'Memperbaiki tulisan dari sesi 3',
          intro: { id: 'Baca lagi pesanmu dari sesi 3. Perbaiki satu sampai tiga hal memakai rubrik, lalu bandingkan lagi dengan model.' } },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca cepat teks dengan kata yang sudah dikenal',
          text: 'Lena is a back-end developer. She works on the mobile app. She lives in Jakarta. She works from home on Fridays. On other days, she works in the office. She likes her team. Her team lead is Maya.',
          questions: [{ q: 'Where does Lena work on Fridays?', options: ['At home', 'In the office', 'At a cafe'], answer: 0, explain: 'Teks: "She works from home on Fridays."' }] }
      ]
    }
  ],

  assessment: {
    questions: [
      { skill: 'reading', passage: "Hi, I'm Dewi. I'm a UI designer. I work on the booking app. I live in Surabaya.", q: 'What does Dewi work on?', options: ['The booking app', 'A mobile game', 'The website'], answer: 0, explain: 'Teks: "I work on the booking app."' },
      { skill: 'reading', passage: "Hi, I'm Dewi. I'm a UI designer. I work on the booking app. I live in Surabaya.", q: 'Where does Dewi live?', options: ['Bandung', 'Surabaya', 'Jakarta'], answer: 1, explain: 'Teks: "I live in Surabaya."' },
      { skill: 'reading', passage: 'Welcome to the team, Sam! Your first meeting is at 10:00 with Maya.', q: 'Who is the first meeting with?', options: ['Sam', 'Maya', 'Tom'], answer: 1, explain: 'Teks: "Your first meeting is at 10:00 with Maya." Sam adalah orang yang disambut.' },
      { skill: 'listening', audio: "Hi, I'm Ken. I'm a back-end developer.", q: "What is Ken's job?", options: ['Front-end developer', 'Back-end developer', 'Tester'], answer: 1, explain: 'Ken berkata "I\'m a back-end developer."' },
      { skill: 'listening', audio: 'I work from home on Mondays.', q: 'When does the speaker work from home?', options: ['On Mondays', 'On Fridays', 'Every day'], answer: 0, explain: 'Pembicara berkata "on Mondays".' },
      { skill: 'listening', audio: "Nice to meet you. I'm from Malaysia.", q: 'Where is the speaker from?', options: ['Indonesia', 'Malaysia', 'Australia'], answer: 1, explain: 'Pembicara berkata "I\'m from Malaysia."' },
      { skill: 'grammar', q: 'They ___ on the QA team.', options: ['is', 'am', 'are'], answer: 2, explain: 'Subjek they memakai are.' },
      { skill: 'grammar', q: '___ is your team lead?', options: ['Who', 'Where', 'When'], answer: 0, explain: 'Who untuk menanyakan orang.' },
      { skill: 'grammar', q: 'She ___ from home on Fridays.', options: ['work', 'works', 'working'], answer: 1, explain: 'Subjek she memakai kata kerja + s.' },
      { skill: 'vocab', kind: 'type', prompt: 'This is my ___, Tom. We work on the same team.', hint: 'Arti: rekan kerja', answer: 'colleague', explain: 'Colleague berarti rekan kerja.' },
      { skill: 'vocab', kind: 'type', prompt: "Hi, I'm Raka. Nice to ___ you.", hint: 'Arti: bertemu', answer: 'meet', explain: 'Ungkapan tetap: Nice to meet you.' },
      { skill: 'vocab', kind: 'type', prompt: 'Today is my first ___ at work.', hint: 'Arti: hari', answer: 'day', explain: 'First day berarti hari pertama.' }
    ]
  }
});
