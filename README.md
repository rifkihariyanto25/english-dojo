# English Dojo

A static web app for learning workplace English (IT developer) from A1 towards B1 and B2: a placement test, four-strand sessions, Leitner cards, listening with TTS, writing, shadowing, interview simulation, and progress based on CEFR can-do statements. No account, no server, no tracking. Data is stored in the browser (localStorage `english.v1`).

> **Important:** the placement test and Units 1 to 5 are **drafts** written without review by a human teacher. Check the naturalness of the language, the difficulty level, and the answer keys before using them widely. Every unit is marked `draft: true`, and the app displays a draft notice.

## How to open

1. **Directly from the file:** open `index.html` with a double click (`file://` address). All features work, including TTS. In Chrome and Edge the microphone also works from `file://`; in other browsers it may not.
2. **Live Server (VS Code) or another local server:** right-click `index.html` and choose *Open with Live Server*, or run `python3 -m http.server 5500` in this folder and open `http://127.0.0.1:5500/`. The microphone and speech recognition require `localhost` or `https`.
3. **Publishing:** upload the whole folder to any static hosting (for example GitHub Pages). No build is needed.

Data is stored **per address (origin)**. `file://`, `http://127.0.0.1:5500`, and a hosted address use separate storage. Always open the app the same way, or move your data through Settings, Export, then Import.

## New player flow

The home page for a new player (no test result, test not skipped, no completed session) shows a "Start with the placement test" card with the buttons "Start the test" and "Skip, start from Unit 1". After the test is completed or skipped, the card changes to "Next step". The test can be retaken from the Progress or Settings page; the old result is replaced only when the new test is completed.

## Structure

```
index.html            single page, all scripts loaded with plain <script> tags (no modules, no fetch)
css/style.css         styles (light theme, AA contrast, 44px+ touch targets)
js/core.js            Dojo namespace, utilities, interface text (i18n)
js/storage.js         localStorage "english.v1" with try/catch, export/import
js/content.js         content registry (addUnit, setPlacement)
js/tts.js, speech.js  synthetic voice, microphone (recordings in memory only), optional speech recognition
js/leitner.js         3-box Leitner cards (1, 3, 7 days)
js/ui.js              components: multiple choice, fill-in, audio player, locked transcript
js/steps/*.js         session step types
js/views/*.js         screens: home, placement test, session, cards, assessment, progress, settings, privacy, about
content/*.js          content: placement.js, unit1.js to unit5.js
tools/                test tools (Node 22 and headless Chrome, no npm packages)
DESIGN.md             principles, screen flow, data schema
DECISIONS.md          key decisions and their reasons
STATUS.md             stage status, test results, known issues
```

## How to add a unit

1. Copy `content/unit5.js` to, for example, `content/unit6.js`, then change the `id` (unique, for example `u6`), `order`, `level`, and contents.
2. Add the following line to `index.html`, in the content section (after `js/content.js` and before `js/tts.js`):
   ```html
   <script src="content/unit6.js"></script>
   ```
3. Run `node tools/validate-content.js` and fix every GALAT (error).
4. Open the app. The unit appears on the level map according to its `level`.

## Content schema

### Placement test (`Dojo.content.setPlacement`)

```js
Dojo.content.setPlacement({
  questions: [
    { id: 'p01', level: 'A1',            // 'A1' | 'A2' | 'B1'
      skill: 'grammar',                  // 'reading' (requires passage) | 'grammar' | 'listening' (requires audio)
      passage: '...', audio: '...',      // optional, depends on skill; audio is read aloud by TTS
      q: 'My name ___ Dina.', options: ['is', 'am', 'are'], answer: 0,
      explain: 'Short explanation in Indonesian.' }
  ]
});
```
Resulting level = the highest level with at least 70 percent accuracy, provided every level below it is also passed.

### Unit (`Dojo.content.addUnit`)

```js
Dojo.content.addUnit({
  id: 'u4', order: 4, level: 'A2', draft: true,
  title: { id: 'Indonesian title', en: 'English title' },
  scenario: { id: 'Work situation in Indonesian', en: '...' },
  cando: [ { id: 'u4-cd-s', skill: 'speaking', text: { id: 'Saya bisa ...', en: 'I can ...' } } ], // skill: reading|listening|writing|speaking
  cards: [  // 12 to 15
    { id: 'u4-01', en: 'chunk', meaning: 'Indonesian meaning', example: 'Example sentence.',
      cloze: { text: 'Sentence with ___.', answer: 'word' /* or ['a', 'b'] */, hint: 'optional' } }
  ],
  writing:   { id, task, situation, minWords, maxWords, frame: [], phrases: [], rubric: [{ text }], model, modelNotes },
  shadowing: { title, lines: ['sentence 1', ...], tips },
  interview: { question, prepSeconds, answerSeconds, structure: [], phrases: [], rubric: [{ text }], model, modelNotes },
  sessions: [ /* exactly 5 */ { title, goal, minutes, steps: [ /* see step types */ ] } ],
  assessment: { questions: [ /* at least 10; multiple choice or { kind: 'type', prompt, answer, hint, explain }; skill field */ ] }
});
```

A `{ id, en }` text can be replaced with a plain string. Use straight quotes (`'` and `"`) and do not use em dashes or en dashes; the validator rejects them.

### Session step types

Every step has a `type` and a `strand` (`input`, `focus`, `output`, `fluency`, which must appear in order within a session, with all four present), plus optional `title`, `intro`, and `summary`.

| type | Fields | Description |
|---|---|---|
| `read` | `text`, `glossary[{en,id}]`, `questions[]` | Reading text; paragraphs separated by blank lines |
| `listen` | `text` or `lines[{who,text}]`, `questions[]`, `sourceUrl?` | TTS audio, the transcript opens after all questions are answered; `sourceUrl` is for an optional link to original audio |
| `dictation` | `items[{text}]` | Sentence-by-sentence dictation, scored per word |
| `gap` | `text` with `{{answer}}` or `{{a\|b}}` | Fill in the gaps while listening |
| `vocab` | `cards[id]` | Introduces new cards, then a quiz (meaning, then fill-in) |
| `review` | `max?` | Reviews due cards (graded with Leitner) |
| `focus` | `note`, `examples[{en,id}]`, `exercises[]` | Exercises: `{kind:'mcq'}`, `{kind:'order', words, answer}`, `{kind:'type', prompt, answer, hint}` |
| `write` | `ref: 'writing'`, `revise?` | The unit's writing task; `revise: true` loads the previous draft |
| `shadow` | `ref: 'shadowing'` | Four stages: listen, repeat with text, repeat without text, record and compare |
| `interview` | `ref: 'interview'` | The question is read aloud, preparation and answer time, rubric, model |
| `speak` | `task, question, prepSeconds, answerSeconds, structure, phrases, rubric, model` | Free speaking task |
| `talk432` | `topic`, `prompts[]`, `times?` | Speak three times with shrinking time (default 2/1.5/1 minutes, or 4/3/2 in Settings) |
| `speedread` | `text`, `questions[]` | Speed reading of easy text, counts words per minute |

Multiple-choice question: `{ q, options: [...], answer: <index from 0>, explain: 'in Indonesian' }`. Every question must have one unambiguous correct answer. The app shuffles the options when displaying them (stable per question per attempt), so write `answer` according to the order in the content; `noShuffle: true` on a question turns shuffling off. The validator gives a PERINGATAN (warning) if more than 60 percent of the correct answers in a unit or test are at the same index.

Card cloze: if more than one word is reasonable, list them all in `answer` (array). If the sentence could also be completed with another correct word, provide a `hint` starting with `Arti:` (meaning), for example `'Arti: tinggal'`, so that only one answer makes sense.

## PWA: install on a phone and use offline

English Dojo can be installed from Chrome and runs without internet. `file://` mode still works as usual: the service worker and manifest are not active there, and the Console reports no errors.

PWA files: `manifest.json`, `service-worker.js`, `js/pwa.js` (registration and new version message), `icons/` (192, 512, maskable). The service worker is only registered on `https:` or `localhost`/`127.0.0.1`. It uses a cache-first strategy for an explicit asset list; navigation without a network falls back to `index.html`; hash routes are unaffected.

### Trying it on a computer
```
python3 -m http.server 5500 --bind 127.0.0.1
```
Open `http://127.0.0.1:5500/index.html`, wait a moment, then stop the server and reload: the app still opens. Automated test: `node tools/pwa-test.js`.

### Required: bump the cache version whenever content or assets change
The old cache stays in use until the cache name changes, so changes to `content/*.js`, `js/*`, `css/*`, `index.html`, or icons will not reach players without this step:
```
node tools/bump-cache.js     # compute the asset hash, bump CACHE_VERSION (english-dojo-v1 becomes v2, etc.)
node tools/dash-test.js           # dashboard at 360/768/1024/1440 px, light and dark, filled and empty, comfort settings
node tools/check-pwa.js      # fails if assets changed but the version was not bumped
```
Adding a new file: register it in `ASSETS` in `service-worker.js` (the validator reports any that were missed), then run `bump-cache.js`. Players who have installed the app see a new version message ("Versi baru tersedia. Muat ulang"); the page does not reload by itself.

### Manual deploy to static hosting
There is no build step. Drag the whole project folder (the contents of this folder, with `index.html` at the root) to Netlify Drop, or upload it to any https static hosting. Leave out the `tools/` folder if you do not need it (the app does not use it). After deploying, open the https address in Chrome on a phone and install it through the three-dot menu, "Install app". Each address has its own learning data; moving to another address or device requires Export and Import in Settings.

### Icons
`node tools/make-icons.js` regenerates the PNG icons without packages (main color #0e5a64). The maskable icon uses an 80 percent safe area.

### Testing on a real phone
TTS voices, speech recognition, the microphone, and the look of the maskable icon depend on the device and cannot be tested here. Try them on a real phone: audio plays after the first tap, microphone permission, offline mode (airplane mode), and the home screen icon.

## Dashboard and appearance

The home page is a soft, light dashboard: greeting and date, a hero box with a "Continue learning" button and a daily goal ring, statistic cards (streak days, due cards, minutes today, CEFR level), "Start here" shortcuts, due reviews, the next session with unit progress, a 14-day area chart, weekly bars, a four-strand donut, a 12-week heatmap, and a level map. Charts appear only when there is data; new players see an invitation to start. All charts are custom made with SVG and CSS (`js/charts.js`) and have text equivalents for screen readers.

- Phone (below 640 px): one column and a bottom tab bar. Tablet (640 to 1024 px): two columns. Desktop (above 1024 px): a collapsible left sidebar, a greeting and date header, and a 12-column bento grid (maximum 1400 px).
- The light theme is the default. Dark theme, text size, density, motion, and the daily goal are in Settings, under the display and comfort section ("Tampilan dan kenyamanan"). They are all stored under a separate key, `english.ui.v1` (not included in the Export file, and `english.v1` is not touched). The motion default follows the system setting.
- The design system is at the top of `css/style.css` (light and dark color variables, shapes, spacing, shadows). New colors must pass `node tools/contrast.js` in both themes.
- Screenshots: `node tools/shots.js docs/screens/after` (sample data is created by the script, not personal data). Before and after images are in `docs/screens/before` and `docs/screens/after`.
- Any new file must be registered in `ASSETS` in `service-worker.js`, followed by `node tools/bump-cache.js`.

## Testing

```
node tools/unit-tests.js          # pure logic (Leitner, streak, storage, placement score)
node tools/validate-content.js    # content schema
node tools/flows.js [url] [name...] # 18 flows in headless Chrome (default file://), flow names can be selected
node tools/smoke.js [url] [width] # all routes, console errors, horizontal scroll
node tools/tour.js "" 360         # screenshots of every step type and touch target check
node tools/contrast.js            # WCAG contrast of the main colors
node tools/check-pwa.js           # manifest, icons, service worker asset list, cache version freshness
node tools/pwa-test.js            # SW on localhost, offline after the server stops, new version message, file:// without errors
```
The test tools use Node 22 and Chrome (`/usr/bin/google-chrome`, changeable through the `CHROME` variable). There are no npm packages.

## Limitations

- Audio quality depends on the TTS voices on the device. Automatic speech recognition is only a rough guide and is off by default.
- Practice with people (colleagues, teachers, mock interviews) is still necessary.
- The English mode so far translates only the menus, buttons, and main labels.
- B1 and B2 have one unit each (Unit 4 and Unit 5). The placement test only measures up to B1.

## License

[MIT License](LICENSE). Copyright (c) 2026 Rifki Aditya Hariyanto. Keep this copyright notice when you copy or reuse the code.
