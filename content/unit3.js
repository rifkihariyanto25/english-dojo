/*
 * Unit 3 (A2): Email singkat ke rekan dan klien.
 * DRAF orisinal. Perlu diperiksa pengajar manusia sebelum dipakai luas.
 * Semua nama orang, klien, dan proyek fiktif.
 */
Dojo.content.addUnit({
  id: 'u3',
  order: 3,
  level: 'A2',
  draft: true,
  title: { id: 'Unit 3: Email singkat ke rekan dan klien', en: 'Unit 3: Short emails to colleagues and clients' },
  scenario: { id: 'Klien bertanya tentang aplikasi. Kamu membalas, memberi kabar terlambat dengan sopan, dan meminta sesuatu dengan batas waktu.', en: 'Replying to a client, sharing updates, and asking politely.' },

  cando: [
    { id: 'u3-cd-w', skill: 'writing', text: { id: 'Saya bisa menulis email singkat untuk memberi kabar, menyampaikan keterlambatan, dan meminta sesuatu dengan sopan.', en: 'I can write a short email with an update and a polite request.' } },
    { id: 'u3-cd-r', skill: 'reading', text: { id: 'Saya bisa memahami email kerja pendek dan menemukan permintaan serta tenggatnya.', en: 'I can find the request and the deadline in a short work email.' } },
    { id: 'u3-cd-l', skill: 'listening', text: { id: 'Saya bisa memahami pesan suara singkat dari klien tentang perubahan jadwal.', en: 'I can understand a short voice message about a schedule change.' } },
    { id: 'u3-cd-s', skill: 'speaking', text: { id: 'Saya bisa menjelaskan status pekerjaan dan keterlambatan secara lisan dalam panggilan singkat.', en: 'I can explain a status and a delay in a short call.' } }
  ],

  cards: [
    { id: 'u3-01', en: "I hope you're well.", meaning: 'Semoga kabarmu baik. (pembuka email)', example: "Hi Anna, I hope you're well.", cloze: { text: "Hi Anna, I hope you're ___.", answer: 'well' } },
    { id: 'u3-02', en: 'Could you send me ...?', meaning: 'Bisakah kamu mengirimi saya ...?', example: 'Could you send me the file?', cloze: { text: '___ you send me the file?', answer: ['Could', 'Can'] } },
    { id: 'u3-03', en: 'attached', meaning: 'terlampir', example: 'Please find the report attached.', cloze: { text: 'Please find the report ___.', answer: 'attached' } },
    { id: 'u3-04', en: 'by Friday', meaning: 'paling lambat hari Jumat', example: 'Please reply by Friday.', cloze: { text: 'Please reply ___ Friday.', answer: 'by' } },
    { id: 'u3-05', en: 'I will send it tomorrow.', meaning: 'Saya akan mengirimnya besok.', example: 'I will send it tomorrow.', cloze: { text: 'I ___ send it tomorrow.', answer: 'will' } },
    { id: 'u3-06', en: 'Thanks for your quick reply.', meaning: 'Terima kasih atas balasan cepatnya.', example: 'Thanks for your quick reply.', cloze: { text: 'Thanks for your quick ___.', answer: 'reply' } },
    { id: 'u3-07', en: 'get back to you', meaning: 'memberi kabar kembali', example: 'Let me check and get back to you.', cloze: { text: 'Let me check and get ___ to you.', answer: 'back' } },
    { id: 'u3-08', en: 'Sorry for the delay.', meaning: 'Maaf atas keterlambatannya.', example: 'Sorry for the delay.', cloze: { text: 'Sorry for the ___.', answer: 'delay' } },
    { id: 'u3-09', en: 'update', meaning: 'kabar terbaru', example: 'Here is a quick update.', cloze: { text: 'Here is a quick ___.', answer: 'update' } },
    { id: 'u3-10', en: 'Best regards,', meaning: 'Salam hormat, (penutup email)', example: 'Best regards, Raka', cloze: { text: 'Best ___, Raka', answer: 'regards' } },
    { id: 'u3-11', en: 'Does ... work for you?', meaning: 'Apakah ... cocok untukmu?', example: 'Does Tuesday work for you?', cloze: { text: 'Does Tuesday ___ for you?', answer: 'work' } },
    { id: 'u3-12', en: 'Please let me know if you have any questions.', meaning: 'Kabari saya kalau ada pertanyaan.', example: 'Please let me know if you have any questions.', cloze: { text: 'Please let me know if you have any ___.', answer: 'questions' } },
    { id: 'u3-13', en: 'as discussed', meaning: 'seperti yang sudah dibahas', example: 'As discussed, the release is on Monday.', cloze: { text: 'As ___, the release is on Monday.', answer: 'discussed' } },
    { id: 'u3-14', en: "I'm afraid ...", meaning: 'Sayangnya ... (untuk kabar kurang baik)', example: "I'm afraid the release will be late.", cloze: { text: "I'm ___ the release will be late.", answer: 'afraid' } }
  ],

  writing: {
    id: 'u3-w',
    task: { id: 'Tulis email ke klien bernama Anna. Kabari bahwa halaman login sudah selesai, fitur dark mode terlambat dua hari (sebutkan alasan singkat dan tanggal baru), lalu minta Anna mengetes halaman login paling lambat hari Kamis.' },
    situation: { id: 'Anna adalah klien dari luar negeri. Ia membaca email di HP, jadi email yang singkat dan jelas lebih baik.' },
    minWords: 50, maxWords: 110,
    frame: ['Subjek yang jelas dan spesifik', 'Salam: Hi Anna,', 'Kalimat pembuka singkat', 'Kabar 1: yang sudah selesai', 'Kabar 2: yang terlambat, alasan singkat, tanggal baru', 'Permintaan sopan dengan batas waktu (by ...)', 'Penutup dan nama'],
    phrases: ['Subject: Update on', 'Hi Anna,', "I hope you're well.", 'Here is a quick update.', "I'm afraid", 'It will be ready', 'Could you', 'by Thursday', 'Please let me know if you have any questions.', 'Best regards,'],
    rubric: [
      { text: 'Subjek email jelas dan spesifik.' },
      { text: 'Ada salam pembuka dan penutup yang sopan.' },
      { text: 'Kabar selesai dan kabar terlambat sama-sama jelas, termasuk tanggal baru.' },
      { text: 'Permintaan memakai Could you atau Please, dengan batas waktu (by ...).' },
      { text: 'Kalimat pendek, tanpa informasi yang tidak perlu.' }
    ],
    model: "Subject: Update on the login page and dark mode\n\nHi Anna,\n\nI hope you're well. Here is a quick update.\n\nThe login page is ready. You can test it on the test server now.\n\nI'm afraid the dark mode will be two days late. We found a problem with the colors. It will be ready next Wednesday.\n\nCould you test the login page by Thursday? Please let me know if you have any questions.\n\nBest regards,\nRaka",
    modelNotes: { id: 'Kabar kurang baik dibuka dengan I\'m afraid, lalu langsung diikuti alasan singkat dan tanggal baru. Klien lebih menghargai kejelasan daripada permintaan maaf yang panjang.' }
  },

  shadowing: {
    title: 'A short voice message to a client',
    lines: ['Hi Anna, this is Raka.', 'Thanks for your email.', 'The login page is ready.', "I'm afraid the dark mode will be late.", 'It will be ready next Wednesday.', "I'll send you an update on Monday."],
    tips: { id: "Ucapkan I'll sebagai satu suku kata pendek. Turunkan nada di akhir kalimat berita agar terdengar yakin." }
  },

  interview: {
    question: 'How do you communicate with clients or other teams?',
    prepSeconds: 30, answerSeconds: 75,
    structure: ['Cara utama (chat, email, rapat) dan kapan memakainya', 'Satu contoh situasi nyata', 'Alasan cara itu berhasil (because, so)'],
    phrases: ['I usually use ... for ...', 'For example, when ...', 'I explain ..., give ..., and ...', 'This helps because ...', 'I also ..., so ...'],
    rubric: [
      { text: 'Saya menyebut cara komunikasi yang saya pakai.' },
      { text: 'Saya memberi satu contoh konkret.' },
      { text: 'Saya menjelaskan alasan dengan because atau so.' },
      { text: 'Saya memakai kalimat lengkap, bukan hanya kata kunci.' }
    ],
    model: 'I usually use chat for quick questions and email for important updates. For example, when a feature is late, I write a short email to the client. I explain the problem, give a new date, and say what we will do next. This helps because the client knows what to expect. I also write a short summary after each meeting, so everyone has the same information.',
    modelNotes: { id: 'Pertanyaan ini menguji komunikasi, bukan teknologi. Contoh tentang kabar keterlambatan menunjukkan kamu jujur dan terorganisasi.' }
  },

  sessions: [
    /* ---------- Sesi 1 ---------- */
    {
      title: 'An email from a client',
      goal: { id: 'Memahami email klien dan membuat permintaan sopan dengan Could you dan Please.' },
      minutes: 35,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: email dari Anna', summary: 'Membaca email dari klien',
          text: "Subject: Questions about the app\n\nHi Raka,\n\nI hope you're well. We tested the new version of the app yesterday. It looks great!\n\nWe have two small questions. First, can users change their password in the app? Second, when can we see the dark mode?\n\nCould you reply by Friday? Our manager wants an update next Monday.\n\nBest regards,\nAnna",
          glossary: [{ en: 'version', id: 'versi' }, { en: 'password', id: 'kata sandi' }, { en: 'dark mode', id: 'tampilan gelap' }, { en: 'reply', id: 'membalas' }],
          questions: [
            { q: 'Why is Anna writing?', options: ['To ask questions about the app', 'To cancel the project', 'To start a new project'], answer: 0, explain: 'Anna menulis "We have two small questions." Subjek emailnya juga "Questions about the app".' },
            { q: 'What does Anna think of the new version?', options: ['It looks great', 'It is too slow', 'It has many bugs'], answer: 0, explain: 'Anna menulis "It looks great!"' },
            { q: 'When does Anna need a reply?', options: ['By Monday', 'By Friday', 'Today'], answer: 1, explain: '"Could you reply by Friday?" Hari Senin adalah saat manajernya ingin update.' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u3-01', 'u3-02', 'u3-03', 'u3-04', 'u3-05'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: permintaan sopan',
          note: 'Untuk meminta sesuatu dengan sopan di email: Could you + kata kerja dasar, atau Can you + kata kerja dasar.\nCould you terdengar sedikit lebih sopan, cocok untuk klien.\nPlease + kata kerja dasar juga sopan dan langsung: Please send me the file.\nSetelah could, can, dan please, kata kerja tidak memakai -s, -ed, atau -ing.',
          examples: [{ en: 'Could you send me the report?', id: 'Bisakah kamu mengirimi saya laporannya?' }, { en: 'Can you check this page?', id: 'Bisakah kamu mengecek halaman ini?' }, { en: 'Please reply by Friday.', id: 'Mohon balas paling lambat Jumat.' }],
          exercises: [
            { kind: 'mcq', q: 'Could you ___ me the file?', options: ['send', 'sends', 'sending'], answer: 0, explain: 'Setelah could you, kata kerja dalam bentuk dasar: send.' },
            { kind: 'mcq', q: 'Which request is the most polite for a client?', options: ['Send me the file now.', 'Could you send me the file, please?', 'You send me the file.'], answer: 1, explain: 'Could you ... please? adalah bentuk paling sopan di antara pilihan ini.' },
            { kind: 'mcq', q: 'Please ___ by Thursday.', options: ['reply', 'replies', 'replied'], answer: 0, explain: 'Setelah please, kata kerja dalam bentuk dasar: reply.' },
            { kind: 'order', prompt: 'Susun permintaannya.', words: ['Could', 'you', 'check', 'the', 'new', 'version'], answer: 'Could you check the new version?', explain: 'Could you + kata kerja dasar + objek.' },
            { kind: 'type', prompt: '___ you send me the link, please?', answer: ['Could', 'Can'], hint: 'Kata untuk meminta dengan sopan.', explain: 'Could atau Can + you + kata kerja dasar untuk meminta.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: pesan suara singkat', summary: 'Meninggalkan pesan suara untuk klien',
          task: { id: 'Tinggalkan pesan suara singkat untuk Anna: kamu sudah menerima emailnya dan akan membalas paling lambat Jumat.' },
          question: "Leave a short voice message for Anna. Say that you got her email and will reply by Friday.",
          prepSeconds: 30, answerSeconds: 40,
          structure: ['Salam dan nama', 'Terima kasih atas emailnya', 'Janji: kapan kamu membalas', 'Penutup ramah'],
          phrases: ['Hi Anna, this is ...', 'Thanks for your email.', "I'll check your questions.", "I'll reply by Friday.", 'Have a nice day!'],
          rubric: [{ text: 'Saya menyebut nama saya di awal.' }, { text: 'Saya menyebut kapan saya akan membalas.' }, { text: 'Pesan saya singkat dan jelas.' }],
          model: "Hi Anna, this is Raka. Thanks for your email. I'll check your questions and reply by Friday. Have a nice day!" },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca ulang email yang sudah dikenal dengan lebih cepat',
          text: "Hi Raka, I hope you're well. We tested the new version of the app yesterday. It looks great! We have two small questions. First, can users change their password in the app? Second, when can we see the dark mode? Could you reply by Friday? Our manager wants an update next Monday.",
          questions: [{ q: 'What does the manager want next Monday?', options: ['An update', 'A new app', 'A password'], answer: 0, explain: 'Teks: "Our manager wants an update next Monday."' }] }
      ]
    },

    /* ---------- Sesi 2 ---------- */
    {
      title: 'A voice message',
      goal: { id: 'Memahami pesan suara tentang perubahan jadwal dan memakai will untuk janji.' },
      minutes: 35,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: pesan suara dari Anna', summary: 'Mendengar pesan suara klien',
          text: "Hi Raka, it's Anna. Thanks for your quick reply yesterday. I'm afraid we need to change our meeting. Tuesday doesn't work for me anymore. Does Thursday at ten work for you? Also, please send me the test report before the meeting. Thanks, and talk soon.",
          questions: [
            { q: 'Why is Anna calling?', options: ['To change the meeting', 'To cancel the project', 'To ask for a password'], answer: 0, explain: 'Anna berkata "we need to change our meeting".' },
            { q: 'What day does Anna suggest?', options: ['Tuesday', 'Wednesday', 'Thursday'], answer: 2, explain: '"Does Thursday at ten work for you?" Selasa adalah hari lama yang tidak lagi cocok.' },
            { q: 'What should Raka send?', options: ['The test report', 'The design', 'The invoice'], answer: 0, explain: 'Anna berkata "please send me the test report before the meeting".' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u3-06', 'u3-07', 'u3-08', 'u3-09', 'u3-10'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: will untuk janji',
          note: "Will + kata kerja dasar dipakai untuk janji dan keputusan yang dibuat saat itu.\nI'll send it tomorrow. We'll fix it this week.\nBentuk negatif: won't (will not). The update won't be ready today.\nDalam email kerja, will membuat janji terdengar jelas.",
          examples: [{ en: "I'll send you the report tomorrow.", id: 'Saya akan mengirimimu laporannya besok.' }, { en: "We'll fix the bug this week.", id: 'Kami akan memperbaiki bug itu minggu ini.' }, { en: "The new version won't be ready today.", id: 'Versi baru tidak akan siap hari ini.' }],
          exercises: [
            { kind: 'mcq', q: 'I ___ send you the report tomorrow.', options: ['will', 'am', 'did'], answer: 0, explain: 'Janji untuk masa depan: will + kata kerja dasar.' },
            { kind: 'mcq', q: 'The new version ___ be ready today. Sorry for the delay.', options: ["won't", "don't", "isn't"], answer: 0, explain: "Negatif will adalah won't, lalu kata kerja dasar be." },
            { kind: 'mcq', q: 'Choose the correct promise.', options: ['I will sending it today.', 'I will send it today.', 'I will sent it today.'], answer: 1, explain: 'Setelah will, kata kerja dalam bentuk dasar: send.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['We', 'will', 'fix', 'the', 'bug', 'this', 'week'], answer: 'We will fix the bug this week.', explain: 'Subjek + will + kata kerja dasar + objek + waktu.' },
            { kind: 'type', prompt: 'I ___ send it tomorrow. I promise.', hint: 'Arti: akan', answer: 'will', explain: 'Will dipakai untuk janji.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: balas pesan Anna', summary: 'Membalas pesan suara klien',
          task: { id: 'Balas pesan Anna: Kamis pukul sepuluh cocok, dan kamu akan mengirim laporan pengujian besok.' },
          question: 'Reply to Anna. Thursday at ten is fine, and you will send the test report tomorrow.',
          prepSeconds: 30, answerSeconds: 40,
          structure: ['Terima kasih atas pesannya', 'Konfirmasi waktu rapat', 'Janji: apa yang akan kamu kirim dan kapan', 'Penutup'],
          phrases: ['Thanks for your message.', 'Thursday at ten works for me.', "I'll send you ...", 'See you on Thursday!'],
          rubric: [{ text: 'Saya mengonfirmasi hari dan jam rapat.' }, { text: 'Saya memakai will untuk janji.' }, { text: 'Saya menutup dengan ramah.' }],
          model: "Hi Anna, thanks for your message. Thursday at ten works for me. I'll send you the test report tomorrow. See you on Thursday!" },
        { type: 'review', strand: 'fluency', title: 'Ulang cepat kartu', summary: 'Mengingat kartu secepat mungkin',
          intro: { id: 'Jawab secepat mungkin. Mengingat dengan cepat adalah bagian dari kelancaran.' }, max: 12 }
      ]
    },

    /* ---------- Sesi 3 ---------- */
    {
      title: 'Writing an update email',
      goal: { id: 'Membaca contoh email update yang baik, lalu menulis email untuk klien.' },
      minutes: 40,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: balasan Raka', summary: 'Membaca contoh email update',
          text: "Subject: Answers about the password and dark mode\n\nHi Anna,\n\nThanks for your questions. Here is a quick update.\n\nYes, users can change their password. The button is on the profile page.\n\nThe dark mode is not ready yet. I'm afraid it will be late. We will send it to you next Wednesday.\n\nPlease let me know if you have any questions.\n\nBest regards,\nRaka",
          glossary: [{ en: 'profile page', id: 'halaman profil' }, { en: 'not ready yet', id: 'belum siap' }],
          questions: [
            { q: 'Where is the password button?', options: ['On the profile page', 'On the login page', 'On the home page'], answer: 0, explain: 'Raka menulis "The button is on the profile page."' },
            { q: 'When will the dark mode be ready?', options: ['Today', 'Next Wednesday', 'Next Friday'], answer: 1, explain: 'Raka menulis "We will send it to you next Wednesday."' },
            { q: 'What does Raka offer at the end?', options: ['To answer more questions', 'To call Anna', 'To meet next week'], answer: 0, explain: '"Please let me know if you have any questions" berarti Raka siap menjawab pertanyaan lain.' }
          ] },
        { type: 'dictation', strand: 'focus', title: 'Dikte', summary: 'Dikte kalimat email',
          items: [{ text: 'Thanks for your email.' }, { text: 'Could you send me the file?' }, { text: 'I will reply by Friday.' }, { text: 'Sorry for the delay.' }, { text: 'See you on Thursday.' }] },
        { type: 'write', strand: 'output', ref: 'writing', title: 'Menulis: email update ke klien', summary: 'Menulis email update ke klien' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: jelaskan keterlambatan', summary: 'Bicara tiga kali dengan waktu menyusut',
          topic: 'Explain a delay to a client.',
          prompts: ['what is late', 'why it is late', 'the new date', 'what you will do next'] }
      ]
    },

    /* ---------- Sesi 4 ---------- */
    {
      title: 'Dates and times',
      goal: { id: 'Memakai on, at, by, dan in untuk waktu, lalu latihan wawancara tentang komunikasi.' },
      minutes: 40,
      steps: [
        { type: 'gap', strand: 'input', title: 'Dengar dan isi: email singkat', summary: 'Mendengar dan mengisi kata yang hilang',
          text: 'Hi Anna, thanks for your {{email}}. The new version is {{ready}}. I will send the {{link}} today. The meeting is on {{Thursday}} at {{ten}}. Best regards, Raka.',
          explain: 'Nama hari dan angka adalah informasi paling penting di email jadwal.' },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Empat kartu kosakata baru', cards: ['u3-11', 'u3-12', 'u3-13', 'u3-14'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: on, at, by, in',
          note: 'Preposisi waktu yang sering muncul di email kerja:\non + hari atau tanggal: on Monday, on 5 May.\nat + jam: at 10 a.m., at noon.\nby + batas waktu (paling lambat): Please reply by Friday.\nin + bulan, tahun, atau jangka waktu: in June, in two days.',
          examples: [{ en: 'The meeting is on Thursday at ten.', id: 'Rapatnya hari Kamis pukul sepuluh.' }, { en: 'Please send it by Friday.', id: 'Mohon kirim paling lambat Jumat.' }, { en: 'The new design will be ready in June.', id: 'Desain baru akan siap bulan Juni.' }],
          exercises: [
            { kind: 'mcq', q: 'The meeting is ___ Thursday.', options: ['on', 'at', 'in'], answer: 0, explain: 'Hari memakai on.' },
            { kind: 'mcq', q: "Let's start ___ 3 p.m.", options: ['on', 'at', 'by'], answer: 1, explain: 'Jam memakai at.' },
            { kind: 'mcq', q: 'Please send the report ___ Friday. That is the deadline.', options: ['by', 'at', 'in'], answer: 0, explain: 'By menyatakan batas waktu (paling lambat).' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['The', 'release', 'is', 'on', 'Monday'], answer: 'The release is on Monday.', explain: 'Hari memakai on.' },
            { kind: 'type', prompt: 'The new design will be ready ___ June.', answer: 'in', explain: 'Bulan memakai in.' }
          ] },
        { type: 'interview', strand: 'output', ref: 'interview', title: 'Simulasi wawancara', summary: 'Menjawab pertanyaan tentang komunikasi' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: email dari klien', summary: 'Bicara tiga kali dengan waktu menyusut',
          topic: 'Tell a colleague about an email from a client.',
          prompts: ['who wrote it', 'what the client wants', 'the deadline', 'what you will do'] }
      ]
    },

    /* ---------- Sesi 5 ---------- */
    {
      title: 'A short call with the client',
      goal: { id: 'Mengulang isi unit: mendengar, shadowing, mengulang kartu, dan memperbaiki email.' },
      minutes: 40,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: panggilan dengan Anna', summary: 'Mendengar panggilan singkat dengan klien',
          lines: [
            { who: 'Anna', text: 'Hi Raka, thanks for joining. Did you get my email?' },
            { who: 'Raka', text: 'Yes, I did. Thanks for your questions. As discussed, the login page is ready.' },
            { who: 'Anna', text: 'Great. And the dark mode?' },
            { who: 'Raka', text: "I'm afraid it will be late. We found a problem with the colors. It will be ready next Wednesday." },
            { who: 'Anna', text: "That's OK. Please send me an update on Monday." },
            { who: 'Raka', text: "Sure. I'll send it on Monday morning." }
          ],
          questions: [
            { q: 'What is ready now?', options: ['The login page', 'The dark mode', 'The new colors'], answer: 0, explain: 'Raka: "the login page is ready".' },
            { q: 'Why is the dark mode late?', options: ['There is a problem with the colors', 'The team is on holiday', 'The client changed the design'], answer: 0, explain: 'Raka: "We found a problem with the colors."' },
            { q: 'When will Raka send an update?', options: ['On Monday morning', 'On Wednesday', 'Today'], answer: 0, explain: 'Raka: "I\'ll send it on Monday morning." Rabu adalah tanggal dark mode siap.' }
          ] },
        { type: 'shadow', strand: 'focus', ref: 'shadowing', title: 'Shadowing: pesan suara', summary: 'Shadowing bertahap dan rekam diri' },
        { type: 'review', strand: 'focus', title: 'Ulang kartu', summary: 'Mengulang kartu yang jatuh tempo', max: 20 },
        { type: 'write', strand: 'output', ref: 'writing', revise: true, title: 'Perbaiki email-mu', summary: 'Memperbaiki email dari sesi 3',
          intro: { id: 'Baca lagi email-mu dari sesi 3. Periksa subjek, preposisi waktu (on, at, by), dan permintaan sopan.' } },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca cepat teks dengan kata yang sudah dikenal',
          text: 'A good work email is short. It has a clear subject. It starts with a greeting. The first lines say why you are writing. Then it gives the details. At the end, it says what happens next. Many people read emails on their phones, so short lines help.',
          questions: [{ q: 'What should the first lines say?', options: ['Why you are writing', 'Your phone number', 'The weather'], answer: 0, explain: 'Teks: "The first lines say why you are writing."' }] }
      ]
    }
  ],

  assessment: {
    questions: [
      { skill: 'reading', passage: 'Hi Raka,\nCould you send me the test report by Wednesday?\nThanks,\nAnna', q: 'What does Anna want?', options: ['The test report', 'A meeting', 'A new password'], answer: 0, explain: 'Anna meminta "the test report".' },
      { skill: 'reading', passage: 'Hi Raka,\nCould you send me the test report by Wednesday?\nThanks,\nAnna', q: 'When is the deadline?', options: ['Monday', 'Wednesday', 'Friday'], answer: 1, explain: '"By Wednesday" berarti paling lambat hari Rabu.' },
      { skill: 'reading', passage: 'Sorry for the delay. The new version will be ready on Friday, not Wednesday.', q: 'What changed?', options: ['The release day', 'The price', 'The design'], answer: 0, explain: 'Hari siapnya berubah dari Rabu ke Jumat.' },
      { skill: 'listening', audio: 'Does Tuesday at two work for you?', q: 'What is the speaker asking about?', options: ['A time for a meeting', 'A file', 'A password'], answer: 0, explain: '"Does Tuesday at two work for you?" menanyakan waktu yang cocok.' },
      { skill: 'listening', audio: "I'm afraid the report will be late. I'll send it tomorrow morning.", q: 'When will the report arrive?', options: ['Today', 'Tomorrow morning', 'Next week'], answer: 1, explain: 'Pembicara berkata "I\'ll send it tomorrow morning."' },
      { skill: 'listening', audio: 'Please find the design attached. Let me know if you have any questions.', q: 'What is attached?', options: ['The report', 'The design', 'The invoice'], answer: 1, explain: 'Pembicara berkata "Please find the design attached."' },
      { skill: 'grammar', q: 'Could you ___ the new page?', options: ['check', 'checks', 'checking'], answer: 0, explain: 'Setelah could you, kata kerja dalam bentuk dasar.' },
      { skill: 'grammar', q: 'I ___ send you the link after lunch.', options: ['will', 'am', 'did'], answer: 0, explain: 'Janji untuk masa depan: will + kata kerja dasar.' },
      { skill: 'grammar', q: 'Please reply ___ Thursday.', options: ['by', 'at', 'in'], answer: 0, explain: 'By menyatakan batas waktu.' },
      { skill: 'vocab', kind: 'type', prompt: 'Sorry for the ___. The report is ready now.', hint: 'Arti: keterlambatan', answer: 'delay', explain: 'Delay berarti keterlambatan.' },
      { skill: 'vocab', kind: 'type', prompt: 'Thanks for your quick ___.', hint: 'Arti: balasan', answer: 'reply', explain: 'Reply berarti balasan.' },
      { skill: 'vocab', kind: 'type', prompt: 'Let me check and get ___ to you.', hint: 'Arti: kembali (memberi kabar)', answer: 'back', explain: 'Get back to you berarti memberi kabar kembali.' }
    ]
  }
});
