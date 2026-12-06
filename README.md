# Class 12 Board Prep Hub

A study website for CBSE Class 12: notes, NCERT corner, formula sheets, question bank,
tests and board papers, entrance-exam mocks (JEE, NEET, NDA, CA, CUET, CLAT), revision tools,
practicals tracker and student accounts.

It is a plain static website: no build step and no server code yet.

## Put it online with Vercel

1. Upload this folder to a GitHub repository (or let Claude push it after you connect GitHub in claude.ai).
2. On vercel.com choose **Add New → Project**, pick the repository and press **Deploy**.
   Framework preset: **Other**. Build command: leave empty. Output directory: leave empty.
3. Every time new code is pushed to the repository, Vercel publishes it automatically.

No environment variables are needed yet. Later steps will add:

| Variable | Secret? | Where it is used |
| --- | --- | --- |
| `SUPABASE_URL` | No (public) | Website: cloud login and saving |
| `SUPABASE_ANON_KEY` | No (public, protected by database rules) | Website: cloud login and saving |
| `SUPABASE_SERVICE_ROLE_KEY` | **Yes** | Server functions only |
| `ANTHROPIC_API_KEY` | **Yes** | AI tutor server function only |

Secret keys go only into Vercel → Project → Settings → Environment Variables. Never put them in any file in this repository.

## Files

- `index.html` – the app (pages, styles and main code)
- `auth.js` – student accounts (currently saved on each device)
- `math.js` – draws formulas as real fractions, powers and roots
- other `*.js` – question banks, notes, diagrams and generators
- `pdfjs.js`, `pdfjs-worker.js` – PDF viewer for the paper library (pdf.js 3.11.174)
- `vercel.json` – security headers
- `tools/build_single_file.py` – makes the offline one-file edition in `dist/`

## Security headers

`vercel.json` sends standard protective headers. The Content-Security-Policy is in
"report-only" mode first: it warns in the browser console without blocking anything.
After checking the live site shows no warnings, it can be switched to enforcing mode.
