# Class 12 Study Hub

All-in-one study app for Class 12, for every stream (Science, Commerce, Arts) and every exam:
CBSE boards, JEE, NEET, NDA, CA Foundation, CUET and CLAT. Notes, NCERT solutions, formula sheets,
previous-year questions, chapter tests, full papers, mock tests, revision and progress tracking.

Made by **Yash** and **Bhavishya**. The Y and B on the open book in the logo are our initials.

It is a plain static website: no build step and no server code. It can be installed on a phone as an app
and opens without internet after the first visit.

## Folder map

| Path | What it is |
| --- | --- |
| `index.html` | The page: every screen of the app |
| `css/style.css` | All styles (dark neon, light and classic dark looks) |
| `js/app.js` | The app's main code |
| `js/auth.js` | Student accounts (kept on each device) |
| `js/math.js` | Draws formulas as real fractions, powers and roots |
| `js/*.js` | Question banks, notes, NCERT, diagrams and generators |
| `js/pdfjs.js`, `js/pdfjs-worker.js` | PDF viewer for the paper library (pdf.js 3.11.174) |
| `icons/` | App icons, favicon and the social share picture |
| `logo/` | Logo files: `mark.svg`, `logo-dark.svg`, `logo-light.svg` |
| `screens/` | Screenshots shown when someone installs the app |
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
