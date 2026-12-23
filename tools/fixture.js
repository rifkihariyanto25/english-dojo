/* Unit uji untuk alur otomatis. Tidak dimuat oleh index.html. */
Dojo.content.addUnit({
  id: 'tx', order: 99, level: 'B2', title: { id: 'Unit uji' }, scenario: 'Uji otomatis', draft: true,
  cando: [{ id: 'tx-c1', skill: 'reading', text: { id: 'Saya bisa membaca teks uji.', en: 'I can read a test text.' } }],
  cards: [
    { id: 'tx-1', en: 'deploy', meaning: 'merilis ke server', example: 'We deploy on Friday.', cloze: { text: 'We ___ on Friday.', answer: 'deploy' } },
    { id: 'tx-2', en: 'bug', meaning: 'kesalahan program', example: 'I found a bug.', cloze: { text: 'I found a ___.', answer: 'bug' } },
    { id: 'tx-3', en: 'branch', meaning: 'cabang git', example: 'Create a new branch.', cloze: { text: 'Create a new ___.', answer: 'branch' } }
  ],
  writing: { id: 'w1', task: 'Tulis email singkat.', minWords: 10, maxWords: 40, frame: ['Salam', 'Isi', 'Penutup'],
    phrases: ['Hi team,', 'Thanks,'], rubric: [{ text: 'Ada salam.' }, { text: 'Ada penutup.' }], model: 'Hi team,\nI am new here.\nThanks,\nAna' },
  shadowing: { title: 'Intro', lines: ['Hi, I am Ana.', 'I test apps.'] },
  interview: { question: 'Tell me about yourself.', prepSeconds: 2, answerSeconds: 2, structure: ['Nama', 'Pekerjaan'],
    rubric: [{ text: 'Saya menyebut nama.' }], model: 'I am Ana. I am a tester.' },
  assessment: { questions: [
    { skill: 'reading', passage: 'Ana is a tester.', q: 'What is Ana?', options: ['A tester', 'A cook'], answer: 0, explain: 'tester' },
    { skill: 'listening', audio: 'I work from home.', q: 'Where?', options: ['At home', 'At the office'], answer: 0, explain: 'from home' },
    { skill: 'vocab', kind: 'type', prompt: 'We ___ on Friday.', answer: 'deploy', explain: 'deploy' }
  ] },
  sessions: [
    { title: 'Test one', minutes: 5, steps: [
      { type: 'read', strand: 'input', text: 'Ana is a tester.\n\nShe finds bugs.', glossary: [{ en: 'tester', id: 'penguji' }],
        questions: [{ q: 'What does Ana do?', options: ['She tests', 'She cooks'], answer: 0, explain: 'tester = penguji' }] },
      { type: 'vocab', strand: 'focus', cards: ['tx-1', 'tx-2', 'tx-3'] },
      { type: 'focus', strand: 'focus', note: 'Catatan.', examples: ['I am Ana.'], exercises: [
        { kind: 'mcq', q: 'I ___ Ana.', options: ['am', 'is'], answer: 0, explain: 'I am.' },
        { kind: 'order', answer: 'I am a tester.', explain: 'Subjek dulu.' },
        { kind: 'type', prompt: 'She ___ a tester.', answer: 'is', explain: 'She is.' }] },
      { type: 'review', strand: 'fluency' }
    ] },
    { title: 'Test two', minutes: 5, steps: [
      { type: 'listen', strand: 'input', lines: [{ who: 'Ana', text: 'Hi, I am Ana.' }, { who: 'Ben', text: 'Hi Ana, I am Ben.' }],
        questions: [{ q: 'Who is Ben?', options: ['A new person', 'Ana'], answer: 0, explain: 'Ben memperkenalkan diri.' }] },
      { type: 'dictation', strand: 'focus', items: [{ text: "I'm on the QA team." }, { text: 'See you tomorrow.' }] },
      { type: 'gap', strand: 'input', text: 'My name is {{Ana}}. I work {{from home|at home}} on Monday.' }
    ] },
    { title: 'Test three', minutes: 5, steps: [
      { type: 'write', strand: 'output', ref: 'writing' },
      { type: 'shadow', strand: 'focus', ref: 'shadowing' },
      { type: 'interview', strand: 'output', ref: 'interview' },
      { type: 'talk432', strand: 'fluency', topic: 'Your job', times: [2, 1, 1] },
      { type: 'speedread', strand: 'fluency', text: 'Ana is a tester. She finds bugs.', questions: [{ q: 'Who finds bugs?', options: ['Ana', 'Ben'], answer: 0, explain: 'Ana.' }] }
    ] }
  ]
});
