/*
 * Unit 5 (B2): Mendiskusikan keputusan teknis dengan klien.
 * DRAF orisinal. Perlu diperiksa pengajar manusia sebelum dipakai luas.
 * Semua nama orang, klien, dan proyek fiktif.
 */
Dojo.content.addUnit({
  id: 'u5',
  order: 5,
  level: 'B2',
  draft: true,
  title: { id: 'Unit 5: Keputusan teknis bersama klien', en: 'Unit 5: Technical decisions with a client' },
  scenario: { id: 'Klien ingin fitur baru selesai dalam dua minggu. Kamu menjelaskan pilihan, risikonya, dan merekomendasikan satu jalan.', en: 'A client wants a new feature in two weeks. You explain the options and the risks, and recommend one.' },

  cando: [
    { id: 'u5-cd-w', skill: 'writing', text: { id: 'Saya bisa menulis usulan yang membandingkan dua pilihan beserta kelebihan, kekurangan, dan rekomendasinya.', en: 'I can write a proposal that compares two options and recommends one.' } },
    { id: 'u5-cd-r', skill: 'reading', text: { id: 'Saya bisa membaca diskusi teknis yang panjang dan menemukan posisi serta alasan tiap pihak.', en: 'I can find each position and reason in a long technical discussion.' } },
    { id: 'u5-cd-l', skill: 'listening', text: { id: 'Saya bisa mengikuti negosiasi dengan klien, termasuk keberatan yang disampaikan secara halus.', en: 'I can follow a client negotiation, including polite objections.' } },
    { id: 'u5-cd-s', skill: 'speaking', text: { id: 'Saya bisa tidak setuju dengan sopan dan mempertahankan rekomendasi dengan alasan.', en: 'I can disagree politely and defend a recommendation.' } }
  ],

  cards: [
    { id: 'u5-01', en: 'trade-off', meaning: 'pertukaran: untung di satu sisi, rugi di sisi lain', example: 'Every option has a trade-off.', cloze: { text: 'Every option has a ___.', answer: ['trade-off', 'tradeoff'] } },
    { id: 'u5-02', en: 'feasible', meaning: 'bisa dilaksanakan', example: 'The deadline is tight but feasible.', cloze: { text: 'The deadline is tight but ___.', answer: 'feasible' } },
    { id: 'u5-03', en: 'scope', meaning: 'cakupan pekerjaan', example: 'We need to reduce the scope.', cloze: { text: 'We need to reduce the ___.', answer: 'scope' } },
    { id: 'u5-04', en: 'in the long run', meaning: 'dalam jangka panjang', example: 'This will cost more in the long run.', cloze: { text: 'This will cost more in the long ___.', answer: 'run' } },
    { id: 'u5-05', en: 'technical debt', meaning: 'utang teknis', example: 'A quick fix adds technical debt.', cloze: { text: 'A quick fix adds technical ___.', answer: 'debt' } },
    { id: 'u5-06', en: 'I see your point, but ...', meaning: 'Saya paham maksudmu, tetapi ...', example: 'I see your point, but the risk is high.', cloze: { text: 'I see your ___, but the risk is high.', answer: 'point' } },
    { id: 'u5-07', en: 'push back on', meaning: 'menyatakan keberatan terhadap', example: 'We had to push back on the deadline.', cloze: { text: 'We had to push ___ on the deadline.', answer: 'back' } },
    { id: 'u5-08', en: 'mitigate', meaning: 'mengurangi dampak', example: 'Extra testing will mitigate the risk.', cloze: { text: 'Extra testing will ___ the risk.', answer: 'mitigate' } },
    { id: 'u5-09', en: 'phase', meaning: 'tahap', example: 'We can deliver it in the second phase.', cloze: { text: 'We can deliver it in the second ___.', answer: 'phase' } },
    { id: 'u5-10', en: 'commit to', meaning: 'berkomitmen pada', example: 'I cannot commit to that date yet.', cloze: { text: 'I cannot ___ to that date yet.', answer: 'commit' } },
    { id: 'u5-11', en: 'assumption', meaning: 'asumsi', example: 'The estimate is based on one assumption.', cloze: { text: 'The estimate is based on one ___.', answer: 'assumption' } },
    { id: 'u5-12', en: 'outweigh', meaning: 'lebih besar daripada', example: 'The benefits outweigh the costs.', cloze: { text: 'The benefits ___ the costs.', answer: 'outweigh' } },
    { id: 'u5-13', en: 'compromise', meaning: 'jalan tengah', example: 'A smaller first release is a good compromise.', cloze: { text: 'A smaller first release is a good ___.', answer: 'compromise' } },
    { id: 'u5-14', en: 'sign off on', meaning: 'menyetujui secara resmi', example: 'The client needs to sign off on the plan.', cloze: { text: 'The client needs to ___ off on the plan.', answer: 'sign' } }
  ],

  writing: {
    id: 'u5-w',
    task: { id: 'Tulis usulan singkat kepada klien bernama Anna. Bandingkan dua pilihan untuk fitur chat: membuat sendiri atau memakai layanan pihak ketiga. Beri rekomendasi dan sebutkan satu risiko beserta cara menguranginya.' },
    situation: { id: 'Anna bukan orang teknis. Ia peduli pada jadwal, biaya, dan risiko, dan akan memutuskan dari usulanmu.' },
    minWords: 100, maxWords: 200,
    frame: ['Subjek dan tujuan usulan', 'Pilihan 1: kelebihan dan kekurangan', 'Pilihan 2: kelebihan dan kekurangan', 'Rekomendasi dan alasannya', 'Risiko dan cara menguranginya', 'Keputusan yang diminta dan tenggatnya'],
    phrases: ['We have two options.', 'The main advantage is', 'On the other hand,', 'I would recommend', 'The main risk is', 'To mitigate this,', 'Could you confirm by'],
    rubric: [
      { text: 'Kedua pilihan dibandingkan dengan adil.' },
      { text: 'Rekomendasi dinyatakan jelas beserta alasan.' },
      { text: 'Risiko tidak disembunyikan.' },
      { text: 'Istilah teknis dijelaskan atau dihindari.' },
      { text: 'Permintaan keputusan memiliki tenggat.' }
    ],
    model: "Subject: Two options for the chat feature\n\nHi Anna,\nWe have two options for the chat feature. The first is to build it ourselves. We would have full control, but it would take about eight weeks. The second is to use an outside chat service. It could be ready in two weeks, although you would pay a monthly fee and depend on another company.\nI would recommend the outside service for the first release, because it lets you test whether customers actually use chat. The main risk is that the fee grows as you get more users. To mitigate this, we will review the cost after three months and keep our code easy to change.\nCould you confirm your choice by Friday?\nBest regards,\nRaka",
    modelNotes: { id: 'Angka dalam contoh ini fiktif. Di pekerjaan nyata, sebutkan asumsi di balik setiap perkiraan.' }
  },

  shadowing: {
    title: 'Disagreeing politely',
    lines: ['I see your point, and the date matters.', 'However, I would not recommend skipping the tests.', 'If something broke, your customers would notice first.', 'What we could do is release a smaller version.', 'Would that work for you?'],
    tips: { id: 'Perlambat pada However dan I would not recommend. Naikkan sedikit nada pada pertanyaan terakhir agar terdengar terbuka.' }
  },

  interview: {
    question: 'Tell me about a time you disagreed with a client or a manager.',
    prepSeconds: 60, answerSeconds: 120,
    structure: ['Konteks dan hal yang diperdebatkan', 'Posisi pihak lain dan alasannya', 'Posisi dan bukti yang kamu bawa', 'Jalan tengah dan hasilnya', 'Yang akan kamu lakukan berbeda'],
    phrases: ['We disagreed about ...', 'From their point of view, ...', 'I was concerned that ...', 'In the end, we agreed to ...', 'Looking back, I should have ...'],
    rubric: [
      { text: 'Saya menjelaskan posisi pihak lain dengan adil.' },
      { text: 'Saya mendukung posisi saya dengan alasan atau bukti.' },
      { text: 'Saya tidak menyalahkan siapa pun.' },
      { text: 'Saya menyebut satu pelajaran dengan should have atau could have.' }
    ],
    model: "We disagreed about a release date. The client wanted to launch before a holiday, which made sense, because that was their busiest week. I was concerned that the payment page had not been tested with real devices. Instead of simply saying no, I showed the list of tests that were still missing and suggested launching without one new feature. In the end, they agreed, and we released that feature two weeks later. Looking back, I should have raised the risk earlier, when we first discussed the date.",
    modelNotes: { id: 'Contoh ini fiktif. Pewawancara ingin melihat cara kamu berpikir, bukan siapa yang menang.' }
  },

  sessions: [
    {
      title: 'A tight deadline',
      goal: { id: 'Memahami permintaan klien dan memakai second conditional untuk membahas pilihan.' },
      minutes: 40,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: permintaan klien', summary: 'Membaca email klien tentang tenggat',
          text: "Hi Raka,\n\nOur competitor has just added live chat, and our sales team is worried. We would like to have the same feature before the campaign starts, which is in two weeks.\n\nI understand that this is short notice. If it helps, we could drop the new report page for now. What we cannot do is move the campaign, because the advertising has already been paid for.\n\nCould you tell me whether this is feasible?\n\nBest,\nAnna",
          glossary: [{ en: 'competitor', id: 'pesaing' }, { en: 'short notice', id: 'pemberitahuan mendadak' }, { en: 'campaign', id: 'kampanye pemasaran' }],
          questions: [
            { q: 'What is Anna not able to change?', options: ['The report page', 'The campaign date', 'The design of the chat'], answer: 1, explain: '"What we cannot do is move the campaign."' },
            { q: 'What does she offer to give up, for now?', options: ['The new report page', 'The advertising', 'Live chat'], answer: 0, explain: '"We could drop the new report page for now."' },
            { q: 'Why can the campaign not move?', options: ['The competitor refuses', 'The sales team is on holiday', 'The advertising is already paid for'], answer: 2, explain: '"Because the advertising has already been paid for."' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u5-01', 'u5-02', 'u5-03', 'u5-04', 'u5-05'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: second conditional',
          note: 'Second conditional dipakai untuk membahas pilihan yang belum diputuskan atau situasi bayangan.\nPolanya: If + past simple, subjek + would atau could + kata kerja dasar.\nDalam negosiasi, pola ini terdengar lebih hati-hati daripada will karena tidak terasa seperti janji.',
          examples: [{ en: 'If we built it ourselves, it would take longer.', id: 'Kalau kita membuatnya sendiri, waktunya akan lebih lama.' }, { en: 'We could finish in time if we reduced the scope.', id: 'Kita bisa selesai tepat waktu kalau cakupannya dikurangi.' }],
          exercises: [
            { kind: 'mcq', q: 'If we ___ an outside service, we would save six weeks.', options: ['use', 'used', 'will use'], answer: 1, explain: 'Second conditional memakai past simple setelah if.' },
            { kind: 'mcq', q: 'If we skipped testing, users ___ find the bugs.', options: ['would', 'will have', 'did'], answer: 0, explain: 'Klausa hasil memakai would + kata kerja dasar.' },
            { kind: 'mcq', q: 'Which sentence sounds most like a firm promise?', options: ['We could finish it in two weeks.', 'We might finish it in two weeks.', 'We will finish it in two weeks.'], answer: 2, explain: 'Will terdengar sebagai komitmen, could dan might tidak.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['It', 'would', 'be', 'safer', 'if', 'we', 'waited'], answer: 'It would be safer if we waited.', explain: 'Klausa if boleh di belakang tanpa koma.' },
            { kind: 'type', prompt: 'If I ___ you, I would start with a smaller version.', hint: 'Bentuk be untuk saran', answer: ['were', 'was'], explain: 'If I were you adalah ungkapan baku untuk memberi saran.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: jelaskan dua pilihan', summary: 'Membandingkan dua pilihan secara lisan',
          task: { id: 'Jelaskan kepada Anna dua cara membuat fitur chat dan akibat masing-masing. Jangan menjanjikan tanggal.' },
          question: 'What options do we have for live chat?',
          prepSeconds: 60, answerSeconds: 90,
          structure: ['Pengakuan atas kebutuhan klien', 'Pilihan 1 dan akibatnya', 'Pilihan 2 dan akibatnya', 'Hal yang masih perlu dicek'],
          phrases: ['I understand why this matters.', 'If we ..., it would ...', 'The trade-off is that ...', 'Before I commit to a date, ...'],
          rubric: [{ text: 'Saya menyebut dua pilihan dan akibatnya.' }, { text: 'Saya memakai would atau could.' }, { text: 'Saya tidak menjanjikan hal yang belum saya periksa.' }],
          model: "I understand why this matters, especially with the campaign so close. If we built the chat ourselves, it would probably take around eight weeks. If we used an outside service, we could have it much sooner, but you would pay a monthly fee. Before I commit to a date, I need to check how that service works with your login system." },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca cepat inti permintaan',
          text: 'Anna wants live chat before her campaign starts in two weeks. A competitor has just added the same feature. She cannot move the campaign, because the advertising has been paid for. However, she is willing to postpone the new report page.',
          questions: [{ q: 'What is Anna willing to postpone?', options: ['The report page', 'The campaign', 'The chat'], answer: 0, explain: 'Teks: "she is willing to postpone the new report page".' }] }
      ]
    },
    {
      title: 'The call with Anna',
      goal: { id: 'Mengikuti negosiasi dan menyatakan ketidaksetujuan dengan sopan.' },
      minutes: 40,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: negosiasi tenggat', summary: 'Mendengar panggilan dengan klien',
          lines: [
            { who: 'Anna', text: 'So, can we have chat in two weeks or not?' },
            { who: 'Raka', text: 'A basic version is feasible, provided that we use an outside service.' },
            { who: 'Anna', text: 'I was hoping for file sharing as well. Our competitor has it.' },
            { who: 'Raka', text: 'I see your point. The difficulty is that file sharing raises security questions that we should not rush.' },
            { who: 'Anna', text: 'Could you not just add it and improve the security later?' },
            { who: 'Raka', text: 'I would rather not. If a private file leaked, it would damage your reputation far more than a missing feature.' },
            { who: 'Anna', text: 'Fair enough. So text chat first, and files in a second phase?' },
            { who: 'Raka', text: 'Exactly. I will write that down so you can sign off on it.' }
          ],
          questions: [
            { q: 'What condition does Raka set for the two week version?', options: ['A bigger team', 'Using an outside service', 'Moving the campaign'], answer: 1, explain: '"Provided that we use an outside service" adalah syaratnya.' },
            { q: 'Why does Raka resist file sharing now?', options: ['It raises security questions', 'The competitor does not have it', 'Anna does not want it'], answer: 0, explain: 'Ia berkata fitur itu menimbulkan pertanyaan keamanan yang tidak boleh diburu.' },
            { q: 'What do they agree on?', options: ['Both features in two weeks', 'No chat this year', 'Text chat first and files later'], answer: 2, explain: '"So text chat first, and files in a second phase?" lalu Raka menjawab "Exactly."' }
          ] },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Lima kartu kosakata baru', cards: ['u5-06', 'u5-07', 'u5-08', 'u5-09', 'u5-10'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: tidak setuju dengan sopan',
          note: 'Akui dulu maksud lawan bicara, lalu sampaikan keberatan, lalu tawarkan jalan lain.\nI would rather not + kata kerja dasar menolak dengan halus.\nProvided that berarti dengan syarat.',
          examples: [{ en: 'I see your point, but I would rather not skip the tests.', id: 'Saya paham, tetapi saya lebih memilih tidak melewati pengujian.' }, { en: 'It is possible, provided that we reduce the scope.', id: 'Itu mungkin, dengan syarat cakupannya dikurangi.' }],
          exercises: [
            { kind: 'mcq', q: 'I would rather not ___ that date yet.', options: ['commit to', 'to commit', 'committing'], answer: 0, explain: 'Setelah would rather not memakai kata kerja dasar.' },
            { kind: 'mcq', q: 'We can finish on time, ___ the design is approved today.', options: ['unless', 'provided that', 'despite'], answer: 1, explain: 'Provided that menyatakan syarat.' },
            { kind: 'mcq', q: 'Which reply is the most diplomatic?', options: ['No, that is a bad idea.', 'You do not understand.', 'I see why you want that. My concern is the risk.'], answer: 2, explain: 'Jawaban ini mengakui maksud klien sebelum menyebut kekhawatiran.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['What', 'we', 'could', 'do', 'is', 'split', 'the', 'work'], answer: 'What we could do is split the work.', explain: 'What we could do is ... memperkenalkan usulan tanpa memaksa.' },
            { kind: 'type', prompt: 'Extra testing will ___ the risk.', hint: 'Arti: mengurangi dampak', answer: 'mitigate', explain: 'Mitigate berarti mengurangi dampak.' }
          ] },
        { type: 'speak', strand: 'output', title: 'Bicara: tolak dengan halus', summary: 'Menolak permintaan dan menawarkan jalan lain',
          task: { id: 'Anna meminta pengujian dilewati agar cepat selesai. Tolak dengan sopan dan tawarkan jalan lain.' },
          question: 'Can we skip testing to save a few days?',
          prepSeconds: 45, answerSeconds: 75,
          structure: ['Akui kebutuhannya', 'Sampaikan keberatan dan akibatnya', 'Tawarkan alternatif', 'Tanyakan pendapatnya'],
          phrases: ['I see your point, but ...', 'I would rather not ...', 'If something went wrong, ...', 'What we could do is ...'],
          rubric: [{ text: 'Saya mengakui kebutuhan klien.' }, { text: 'Saya menjelaskan akibat nyata, bukan hanya menolak.' }, { text: 'Saya menawarkan alternatif.' }],
          model: "I see your point, and I know the date is important. But I would rather not skip testing. If the chat stopped working during your campaign, customers would notice immediately. What we could do is test only the main flows now and postpone the extra features. Would that work for you?" },
        { type: 'review', strand: 'fluency', title: 'Ulang cepat kartu', summary: 'Mengingat kartu secepat mungkin',
          intro: { id: 'Jawab secepat mungkin, lalu buat satu kalimat sendiri untuk tiap kartu yang salah.' }, max: 12 }
      ]
    },
    {
      title: 'Putting it in writing',
      goal: { id: 'Membaca perbandingan pilihan, lalu menulis usulan untuk klien.' },
      minutes: 45,
      steps: [
        { type: 'read', strand: 'input', title: 'Baca: diskusi tim tentang data', summary: 'Membaca dua pendapat yang berbeda',
          text: "Tom: I think we should move to the new database now. The old one slows down every month, and the longer we wait, the more data we will have to move.\n\nLena: I agree that it has to happen, but not this sprint. Nobody has tested the migration with real data. If it failed during the campaign, we would have no quick way back.\n\nTom: That is a fair concern. Could we run a trial on a copy first?\n\nLena: Yes. If the trial goes well, we can schedule the real move after the campaign.",
          glossary: [{ en: 'migration', id: 'pemindahan data' }, { en: 'sprint', id: 'putaran kerja singkat' }, { en: 'trial', id: 'uji coba' }],
          questions: [
            { q: 'What do Tom and Lena agree about?', options: ['The move is necessary', 'The move should happen now', 'The old database is fine'], answer: 0, explain: 'Lena berkata "I agree that it has to happen". Yang diperdebatkan adalah waktunya.' },
            { q: "What is Lena's main concern?", options: ['The cost of the new database', 'There is no tested way back', 'Tom is too busy'], answer: 1, explain: 'Migrasi belum diuji dan tidak ada cara cepat untuk kembali bila gagal.' },
            { q: 'What will they do first?', options: ['Move all the data', 'Cancel the campaign', 'Run a trial on a copy'], answer: 2, explain: 'Tom mengusulkan uji coba pada salinan dan Lena setuju.' }
          ] },
        { type: 'dictation', strand: 'focus', title: 'Dikte', summary: 'Dikte ungkapan negosiasi',
          items: [{ text: 'Every option has a trade-off.' }, { text: 'I would rather not promise that date.' }, { text: 'The benefits outweigh the costs.' }, { text: 'Could you confirm your choice by Friday?' }, { text: 'We can add it in the second phase.' }] },
        { type: 'write', strand: 'output', ref: 'writing', title: 'Menulis: usulan dua pilihan', summary: 'Menulis usulan untuk klien' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: pertahankan rekomendasi', summary: 'Bicara topik yang sama tiga kali, makin cepat',
          topic: 'Recommend one option for the chat feature.',
          prompts: ['the two options', 'your recommendation', 'the main risk', 'how you would reduce it'],
          times: [240, 180, 120] }
      ]
    },
    {
      title: 'Looking back',
      goal: { id: 'Membahas hal yang seharusnya dilakukan, lalu latihan wawancara tentang perbedaan pendapat.' },
      minutes: 45,
      steps: [
        { type: 'gap', strand: 'input', title: 'Dengar dan isi: evaluasi proyek', summary: 'Mendengar evaluasi setelah rilis',
          text: "The chat went live on time, but we should have {{discussed}} the fee earlier. Anna was {{surprised}} by the first invoice. We could have {{avoided}} that if we had shown her a simple {{estimate}} before she signed off.",
          explain: 'Kata yang hilang membawa isi evaluasi: apa yang terlewat dan bagaimana mencegahnya.' },
        { type: 'vocab', strand: 'focus', title: 'Kartu baru', summary: 'Empat kartu kosakata baru', cards: ['u5-11', 'u5-12', 'u5-13', 'u5-14'] },
        { type: 'focus', strand: 'focus', title: 'Fokus: should have, could have',
          note: 'Should have + bentuk ketiga menyatakan hal yang sebaiknya dilakukan tetapi tidak dilakukan.\nCould have + bentuk ketiga menyatakan hal yang sebenarnya bisa terjadi.\nThird conditional: If + had + bentuk ketiga, subjek + would have + bentuk ketiga.',
          examples: [{ en: 'We should have tested it earlier.', id: 'Kita seharusnya mengujinya lebih awal.' }, { en: 'If we had asked, we would have known.', id: 'Kalau kita bertanya, kita pasti sudah tahu.' }],
          exercises: [
            { kind: 'mcq', q: 'We should have ___ the client about the fee.', options: ['warn', 'warned', 'warning'], answer: 1, explain: 'Should have diikuti bentuk ketiga: warned.' },
            { kind: 'mcq', q: 'If we ___ the data, we would have seen the problem.', options: ['had checked', 'would check', 'check'], answer: 0, explain: 'Klausa if pada third conditional memakai had + bentuk ketiga.' },
            { kind: 'mcq', q: '"We could have lost the data." What happened?', options: ['The data was lost.', 'The data will be lost.', 'The data was not lost, but there was a risk.'], answer: 2, explain: 'Could have menyatakan kemungkinan yang tidak terjadi.' },
            { kind: 'order', prompt: 'Susun kalimatnya.', words: ['I', 'should', 'have', 'raised', 'it', 'sooner'], answer: 'I should have raised it sooner.', explain: 'Subjek + should have + bentuk ketiga.' },
            { kind: 'type', prompt: 'If they had told us, we would ___ changed the plan.', answer: 'have', explain: 'Would have + bentuk ketiga.' }
          ] },
        { type: 'interview', strand: 'output', ref: 'interview', title: 'Simulasi wawancara', summary: 'Menceritakan perbedaan pendapat' },
        { type: 'talk432', strand: 'fluency', title: 'Kelancaran: evaluasi proyek', summary: 'Bicara tiga kali dengan waktu menyusut',
          topic: 'Look back at a project: what went well and what you would change.',
          prompts: ['the goal', 'what went well', 'what you should have done differently', 'what you will do next time'],
          times: [240, 180, 120] }
      ]
    },
    {
      title: 'Signing off',
      goal: { id: 'Mengulang isi unit: mendengar ringkasan, shadowing, kartu, dan revisi usulan.' },
      minutes: 45,
      steps: [
        { type: 'listen', strand: 'input', title: 'Dengar: pesan suara klien', summary: 'Mendengar persetujuan bersyarat',
          lines: [
            { who: 'Anna', text: 'Hi Raka, I have read your proposal and I am happy to go with the outside service.' },
            { who: 'Anna', text: 'There is one thing, though. Our finance team will only approve it if the fee is capped for the first year.' },
            { who: 'Anna', text: 'Could you ask the provider whether that is possible? If not, we may need to reconsider.' }
          ],
          questions: [
            { q: 'What has Anna accepted?', options: ['The outside service', 'Building it in house', 'A later campaign'], answer: 0, explain: '"I am happy to go with the outside service."' },
            { q: 'What does the finance team require?', options: ['A lower price today', 'A cap on the fee for one year', 'A new provider'], answer: 1, explain: '"Only approve it if the fee is capped for the first year."' },
            { q: 'Is the decision final?', options: ['Yes, completely', 'No, she has rejected it', 'No, it depends on the answer about the fee'], answer: 2, explain: '"If not, we may need to reconsider" berarti masih bersyarat.' }
          ] },
        { type: 'shadow', strand: 'focus', ref: 'shadowing', title: 'Shadowing: tidak setuju dengan sopan', summary: 'Shadowing bertahap dan rekam diri' },
        { type: 'review', strand: 'focus', title: 'Ulang kartu', summary: 'Mengulang kartu yang jatuh tempo', max: 20 },
        { type: 'write', strand: 'output', ref: 'writing', revise: true, title: 'Perbaiki usulanmu', summary: 'Memperbaiki tulisan dari sesi 3',
          intro: { id: 'Baca usulanmu sebagai klien yang bukan orang teknis. Perbaiki bagian yang belum membantu pengambilan keputusan.' } },
        { type: 'speedread', strand: 'fluency', title: 'Baca cepat', summary: 'Membaca cepat ringkasan keputusan',
          text: 'Anna accepted the outside service, although her finance team added a condition. The fee must be capped for the first year. Raka will ask the provider. If a cap is not possible, the client may reconsider the whole plan.',
          questions: [{ q: 'Who will ask the provider?', options: ['Raka', 'Anna', 'The finance team'], answer: 0, explain: 'Teks: "Raka will ask the provider."' }] }
      ]
    }
  ],

  assessment: {
    questions: [
      { skill: 'reading', passage: 'While the cheaper plan would cover our current traffic, it offers no support at weekends. Given that most of our sales happen then, I would not recommend it.', q: 'Why does the writer reject the cheaper plan?', options: ['It cannot handle the traffic', 'It has no weekend support', 'It is too new'], answer: 1, explain: 'Tidak ada dukungan akhir pekan, padahal saat itu penjualan terbanyak.' },
      { skill: 'reading', passage: 'While the cheaper plan would cover our current traffic, it offers no support at weekends. Given that most of our sales happen then, I would not recommend it.', q: 'What does the writer concede about the cheaper plan?', options: ['It would handle current traffic', 'It has better support', 'It would increase sales'], answer: 0, explain: 'Klausa While ... mengakui satu kelebihan sebelum menolak.' },
      { skill: 'reading', passage: 'The estimate assumes that the existing login system can be reused. Should that turn out to be wrong, please add at least one week.', q: 'What could make the work longer?', options: ['A larger team', 'A new design', 'Being unable to reuse the login system'], answer: 2, explain: '"Should that turn out to be wrong" berarti jika asumsi penggunaan ulang login keliru.' },
      { skill: 'listening', audio: "I wouldn't say it's impossible, but I'd be uncomfortable promising it before we've seen the data.", q: 'What is the speaker doing?', options: ['Agreeing to the date', 'Refusing to promise yet', 'Saying it can never be done'], answer: 1, explain: 'Pembicara tidak menyebutnya mustahil, tetapi belum mau berjanji.' },
      { skill: 'listening', audio: "That works for me in principle, although I'll need to run it past my director first.", q: 'Is the plan approved?', options: ['Not yet', 'Yes, finally', 'It was rejected'], answer: 0, explain: '"In principle" dan "run it past my director" berarti persetujuan belum final.' },
      { skill: 'listening', audio: 'Had we known about the extra requirement, we would have quoted a higher price.', q: 'Did they know about the requirement when they gave the price?', options: ['Yes', 'No', 'The speaker is not sure'], answer: 1, explain: '"Had we known" berarti mereka tidak tahu saat itu.' },
      { skill: 'grammar', q: 'If we ___ more time, we would build it ourselves.', options: ['have', 'had', 'will have'], answer: 1, explain: 'Second conditional memakai past simple setelah if.' },
      { skill: 'grammar', q: 'We should have ___ this risk in March.', options: ['mentioned', 'mention', 'mentioning'], answer: 0, explain: 'Should have diikuti bentuk ketiga.' },
      { skill: 'grammar', q: '___ the short deadline, the team delivered the main features.', options: ['Although', 'However', 'Despite'], answer: 2, explain: 'Despite diikuti frasa benda. Although memerlukan klausa.' },
      { skill: 'vocab', kind: 'type', prompt: 'Every option has a ___.', hint: 'Arti: untung di satu sisi, rugi di sisi lain', answer: ['trade-off', 'tradeoff'], explain: 'Trade-off adalah pertukaran antara kelebihan dan kekurangan.' },
      { skill: 'vocab', kind: 'type', prompt: 'We had to push ___ on the deadline.', hint: 'Arti gabungan: menyatakan keberatan', answer: 'back', explain: 'Push back on berarti menyatakan keberatan.' },
      { skill: 'vocab', kind: 'type', prompt: 'The client needs to ___ off on the plan.', hint: 'Arti gabungan: menyetujui resmi', answer: 'sign', explain: 'Sign off on berarti menyetujui secara resmi.' }
    ]
  }
});
