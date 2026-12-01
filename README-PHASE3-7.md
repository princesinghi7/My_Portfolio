# Phases 3–7 Upgrade Notes

See `PHASE3-TO-PHASE7-CHANGELOG.md` for a phase-by-phase summary.

## Run locally (static frontend)
1. Open a terminal in `Portfolio/frontend`.
2. Run `python -m http.server 5500 --bind 127.0.0.1`.
3. Visit `http://127.0.0.1:5500/`.

## Optional contact backend
1. Open a terminal in `Portfolio/backend`.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and configure SMTP values if you want website form delivery.
4. Run `npm start`.

Do not commit `.env` or publish SMTP credentials. For a deployed site, configure your actual domain in SEO metadata, sitemap, and robots.txt. Exact project repository links should be added when confirmed.
