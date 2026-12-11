# Class 9–12 Study Hub

All-in-one study app for CBSE **Classes 9, 10, 11 and 12**. After logging in, a student picks a class,
then a stream (Classes 11 and 12) and a board or entrance mode (JEE, NEET, NDA, CA, CUET, CLAT).

- **Class 9:** the new 2026-27 NCERT books (Ganita Manjari, Exploration, Understanding Society, Kaveri, Ganga),
  taught the fun way: a story for every chapter, fun facts, memory tricks, jokes, XP and levels, daily missions,
  and a quiz battle against Robo.
- **Class 10:** Maths, Science, Social Science, English and Hindi A or B for the 2027 board exam (Phase 1 from
  16 February 2027), plus a JEE/NEET foundation challenge.
- **Class 11:** every stream, with school-exam notes and an early start on JEE, NEET and other entrance exams.
  Commerce students also get the **Journal Entry Lab** (Tests tab): run a small shop for three months,
  pass 24 journal entries and watch the ledger and trial balance update.
- **Class 12:** boards and entrance exams with notes, NCERT, PYQs, papers and mocks.
- **Level practice** (Tests tab, every class and stream): pick a chapter or a topic, then Easy, Medium or
  Hard. Each level has 10 questions (MCQ, fill in the blank, one-word, numerical, assertion–reason, short,
  long and case-based), and every wrong answer adds one more question, up to 10 extra.
- **AI Saathi** (AI tab, and a button under every answer): ask a doubt, get any question explained,
  get a written answer checked with marks, or make a study plan. Free, 20 questions a day per phone, answers in
  Hinglish, English or Hindi. It needs a one-time setup (see "AI Saathi setup" below); until then it says "coming soon".
- **Works like a study app:** on a phone, five tabs sit at the bottom (Home, Padhai, Tests, Revise, AI), with search,
  streak and profile at the top; on a laptop the same sections are in the side menu. Search (🔍, or the `/` key)
  finds chapters, topics, formulas, notes, questions and pages. Home has a "Continue learning" card and quick buttons.
- **Every chapter is a course:** steps in order (story for Class 9, topics, notes, video lesson, formulas or key facts,
  NCERT questions, practice, PYQs, chapter test), each with "Mark as done" and a progress bar. The video step opens
  the free NCERT Official YouTube channel and explains the DIKSHA QR codes in NCERT books; it needs internet.
- **My results** (Tests tab): score trend, accuracy by subject, the chapters to fix first, time per question and a
  report for every test.

Made by **Yash** and **Bhavishya**. The Y and B on the open book in the logo are our initials.

It is a static website with no build step. The only server code is `api/ai.js`, a small Vercel function used by
AI Saathi. It can be installed on a phone as an app and opens without internet after the first visit (AI Saathi
needs internet).

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | The page: every screen of the app |
| `style.css` | All styles (dark neon, light and classic dark looks) |
| `js/app.js` | The app's main code |
| `js/auth.js` | Student accounts (kept on each device) |
| `js/math.js` | Draws formulas as real fractions, powers and roots (leaves accounting short forms like A/c, b/d and c/d as plain text) |
| `js/*.js` | Question banks, notes, NCERT, diagrams and generators. `index.html` holds a list of them (the "data map") with the classes that need each file, so a student's phone downloads only the files for their own class |
| `js/c9.js`, `js/c10.js`, `js/c11x.js` | Class 9, Class 10 and Class 11 subjects: notes, questions, stories and generators |
| `js/tq-9.js` … `js/tq-12.js` | Topic-wise practice questions, one file per class (10+ per chapter, with Assertion–Reason, 2-mark, 3-mark, long-answer and case-based questions). `tq-12.js` also has the entrance-exam extras (reasoning, quant, GK, law) and the Class 12 topic lists |
| `js/tq2-9.js` … `js/tq2-12.js` | More practice questions for chapters that had few, one file per class: every chapter without a number-question maker has at least 20 questions. They only add questions, so saved progress and bookmarks keep working |
| `js/formulas-lower.js` | Chapter-wise formula and key-fact sheets for Class 9 and 10 Maths, Science and Social Science, and grammar and writing sheets for English and Hindi |
| `js/hing-9.js`, `js/hing-10.js`, `js/hing-11.js` | "Hinglish mein samjho" explanations for Classes 9, 10 and 11, one file per class: a short Roman-Hinglish summary of every chapter in every subject except Hindi (Hindi notes are already in Hindi). Class 12 has its own in `js/hing.js` |
| `js/gen-lower.js` | Number-question makers for Level practice: Classes 9–11 Maths, Science, Physics, Chemistry, Accountancy, Economics and Geography, plus Class 12 Accountancy, Economics and Aptitude. Each one makes a fresh question with new numbers every time |
| `js/ncex-9.js`, `js/ncex-10.js`, `js/ncex-11.js` | NCERT corner for Classes 9–11, one file per class: reworded NCERT textbook questions with model answers for every chapter of Classes 10 and 11, and important questions for each chapter of the new Class 9 books |
| `js/pdfjs.js`, `js/pdfjs-worker.js` | PDF viewer for the paper library (pdf.js 3.11.174) |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `favicon-32.png`, `og-image.jpg` | App icons, favicon and the link-preview picture `og-image.jpg` (1200×630, about 100 KB: WhatsApp only shows small pictures) |
| `mark.svg`, `mark-simple.svg`, `logo-dark.svg`, `logo-light.svg` | Logo files: `mark.svg`, `logo-dark.svg`, `logo-light.svg` |
| `01-home.webp` … `06-me.webp` | Screenshots shown when someone installs the app |
| `manifest.json` | Lets phones install the app (name, icons, colours) |
| `sw.js` | Makes the app open offline; always fetches fresh files when online. It saves the files every class needs when installed, and the files of the student's own class as soon as the page tells it which ones those are |
| `privacy.html` | Privacy policy (Google Play asks for its link) |
| `vercel.json` | Security headers for Vercel |
| `api/ai.js` | AI Saathi's server part (a Vercel function at `/api/ai`). It sends a student's question to Cloudflare Workers AI and returns the answer. The Cloudflare key is read from Vercel's Environment Variables, never from a file. Nothing a student sends is saved or logged. Must stay inside an `api` folder |
| `tools/` | `make_sw.py` rewrites `sw.js` if the list of files changes (it reads the data map in `index.html`); `build_single_file.py` makes a one-file offline copy with every class inside |

## Put it online (GitHub + Vercel)

1. Upload everything in this folder to your GitHub repository (folders included). The `api` folder must stay
   a folder named `api` (see "Uploading api/ai.js" below if your upload drops folders).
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

## AI Saathi setup (free, about 10 minutes, once)

AI Saathi uses Cloudflare Workers AI on its **free plan**: 10,000 "Neurons" a day, about 300–500 answers in total
for all students together. When they run out, AI Saathi says so and starts again at 5:30 AM India time (00:00 UTC).
On the free plan nothing can ever be charged: just never upgrade to "Workers Paid". The model is Google's Gemma 4
(Apache 2.0 licence). Cloudflare does not keep the questions and does not use them to train AI models.

1. **An adult (parent or teacher) makes the Cloudflare account** at dash.cloudflare.com/sign-up. Cloudflare's
   services are not meant for people under 18. No card is needed. Keep the account on the Free plan.
2. In the Cloudflare dashboard open **Workers AI** → **Use REST API** and copy the **Account ID**.
3. On the same page choose **Create a Workers AI API Token** → **Create API Token** → **Copy API Token**.
   This token can only use Workers AI. Never paste it in a chat, a file, GitHub or WhatsApp.
4. Vercel → your project → **Settings → Environment Variables**. Add two variables (Production and Preview):
   - `CF_ACCOUNT_ID` = the Account ID
   - `CF_API_TOKEN` = the token
5. Vercel → **Deployments** → ⋯ next to the newest one → **Redeploy**. (New variables only work after a redeploy.)
6. Open the site's **AI Saathi** page (`/#ai`). It should say **AI chalu hai**.
   - "jald aa raha hai": a variable is missing, or you did not redeploy, or `api/ai.js` was not uploaded.
   - "code: key": the Account ID or token is wrong. Copy them again (no spaces).
   - Answers often say "der laga di": Vercel → Settings → Functions → turn **Fluid compute** on.

Optional variables: `AI_OFF` = `1` switches AI Saathi off at once (redeploy after adding it).
`AI_MODEL` uses another Cloudflare model, for example `@cf/openai/gpt-oss-20b` (the code already falls back to
it by itself if Gemma 4 ever stops being available).

What the app does to keep it safe for students: a one-time note with a tick before first use; 20 questions a day
per phone; every answer is labelled AI and says to check with NCERT; phone numbers and email addresses are blocked
before sending; study-only rules for the AI; a caring reply with the Tele-MANAS helpline (14416) if a student
writes about hurting themselves; nothing is saved.

## Uploading api/ai.js

Vercel only runs `ai.js` when it is inside a folder named `api`. If you upload with "choose your files", the
folder is skipped. Then add it by hand once: on GitHub open your repository → **Add file → Create new file** →
type `api/ai.js` as the name (typing the `/` makes the folder) → paste the whole text of `ai.js` → **Commit**.
On a computer you can also drag the `api` folder onto GitHub's **Upload files** page.

## Secrets

The only secret is the Cloudflare token for AI Saathi. It goes only into
Vercel → Project → Settings → Environment Variables (`CF_API_TOKEN`), never into any file here.
If cloud accounts are added later, their secret keys go there too.

## Adding a new data file

Add the file to the data map near the end of `index.html` (the `<script type="application/json" id="datamap">` list):
`["my-file.js", "*"]` for every class, or `["my-file.js", "10"]` / `["my-file.js", "11,12"]` for some classes.
Keep the order: a file that adds questions to a subject must come after the file that creates that subject,
so question numbers (ids) never change. Then run `python3 tools/make_sw.py .` to refresh `sw.js`.
