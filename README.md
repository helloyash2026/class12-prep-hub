# Class 9–12 Study Hub

All-in-one study app for CBSE **Classes 9, 10, 11 and 12**. After logging in, a student picks a class,
then a stream (Classes 11 and 12) and a board or entrance mode (JEE, NEET, NDA, CA, CUET, CLAT).

- **Class 9:** the new 2026-27 NCERT books (Ganita Manjari, Exploration, Understanding Society, Kaveri, Ganga),
  taught the fun way: a story for every chapter, fun facts, memory tricks, jokes, XP and levels, daily missions,
  and a quiz battle against Robo.
- **Class 10:** Maths, Science, Social Science, English and Hindi A or B for the 2027 board exam (Phase 1 from
  16 February 2027), plus a JEE/NEET foundation challenge.
- **Class 11:** every stream, with school-exam notes and an early start on JEE, NEET and other entrance exams.
  Commerce students also get the **Journal Entry Lab** (Practice menu): run a small shop for three months,
  pass 24 journal entries and watch the ledger and trial balance update.
- **Class 12:** boards and entrance exams with notes, NCERT, PYQs, papers and mocks.
- **Level practice** (Practice menu, every class and stream): pick a chapter or a topic, then Easy, Medium or
  Hard. Each level has 10 questions (MCQ, fill in the blank, one-word, numerical, assertion–reason, short,
  long and case-based), and every wrong answer adds one more question, up to 10 extra.

Made by **Yash** and **Bhavishya**. The Y and B on the open book in the logo are our initials.

It is a plain static website: no build step and no server code. It can be installed on a phone as an app
and opens without internet after the first visit.

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | The page: every screen of the app |
| `style.css` | All styles (dark neon, light and classic dark looks) |
| `js/app.js` | The app's main code |
| `js/auth.js` | Student accounts (kept on each device) |
| `js/math.js` | Draws formulas as real fractions, powers and roots (leaves accounting short forms like A/c, b/d and c/d as plain text) |
| `js/*.js` | Question banks, notes, NCERT, diagrams and generators |
| `js/c9.js`, `js/c10.js`, `js/c11x.js` | Class 9, Class 10 and Class 11 subjects: notes, questions, stories and generators |
| `js/tq.js` | Topic-wise practice questions for every chapter of Classes 9–12 (10+ per chapter, with Assertion–Reason, 2-mark, 3-mark, long-answer and case-based questions for Class 11 Commerce), and topic lists for Class 12 Commerce, Humanities and CUET subjects |
| `js/gen-lower.js` | Number-question makers for Level practice: Classes 9–11 Maths, Science, Physics, Chemistry, Accountancy, Economics and Geography, plus Class 12 Accountancy, Economics and Aptitude. Each one makes a fresh question with new numbers every time |
| `js/ncex-lower.js` | NCERT corner for Classes 9–11: reworded NCERT textbook questions with model answers for every chapter of Classes 10 and 11, and important questions for each chapter of the new Class 9 books |
| `js/pdfjs.js`, `js/pdfjs-worker.js` | PDF viewer for the paper library (pdf.js 3.11.174) |
| `` | App icons, favicon and the social share picture |
| `` | Logo files: `mark.svg`, `logo-dark.svg`, `logo-light.svg` |
| `` | Screenshots shown when someone installs the app |
| `manifest.json` | Lets phones install the app (name, icons, colours) |
| `sw.js` | Makes the app open offline; always fetches fresh files when online |
| `privacy.html` | Privacy policy (Google Play asks for its link) |
| `vercel.json` | Security headers for Vercel |
| `tools/` | `make_sw.py` rewrites `sw.js` if the list of files changes; `build_single_file.py` makes a one-file offline copy |

## Put it online (GitHub + Vercel)

1. Upload everything in this folder to your GitHub repository (folders included).
2. On vercel.com choose **Add New → Project**, pick the repository and press **Deploy**.
   Framework preset: **Other**. Build command and output directory: leave empty.
3. Every time new files are pushed to the repository, Vercel publishes them automatically.

## Install as an app

Open the site in Chrome on Android and tap **Install** on the Home screen card (or ⋮ → **Install app**).
On iPhone, open it in Safari and tap Share → **Add to Home Screen**.

## Google Play (Android app)

Package the live site with PWABuilder (pwabuilder.com → Package for stores → Google Play).
Its download includes `assetlinks.json`: put it in this repository at `.well-known/assetlinks.json`, then add the
SHA-256 fingerprint from Play Console → App integrity → App signing key certificate.
Keep the signing key file and its passwords private: never put them in this repository.

## Secrets

No keys are needed. If cloud accounts are added later, secret keys go only into
Vercel → Project → Settings → Environment Variables, never into any file here.
