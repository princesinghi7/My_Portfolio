# Prince Singh Portfolio

This repository contains a portfolio website for Prince Singh with a static frontend and optional Node.js backend support for email contact.

## What you can deploy

- `frontend/index.html`, `frontend/styles.css`, `frontend/script.js` — static portfolio pages
- `backend/server.js` — optional backend to send contact form messages via SMTP

## Local setup

1. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```

2. Copy `.env.example` to `.env` and update values:
   ```bash
   copy .env.example .env
   ```

   > Important: do not commit or deploy the `.env` file. The repo already ignores `.env` via `.gitignore`.
   > Use `backend/.env.example` as the template for local setup only.

   Set `SMTP_HOST`, `SMTP_USER`, and `SMTP_PASS` to valid SMTP credentials before starting the backend.

3. Start the backend server:
   ```bash
   npm start
   ```

4. Open `http://localhost:3000`

## Deploying live

### Option 1: Static site only

If you only want the portfolio, deploy the `frontend` folder to:
- GitHub Pages
- Netlify
- Vercel (static site)

This is the fastest path to go live.

Recommended GitHub Pages workflow:
1. Create a GitHub repository and push this project.
2. Enable Pages in repository settings.
3. Set the source to `master` or `main` branch and use the `/frontend` folder.

You can also use this GitHub Action to publish automatically from the `frontend` folder after each push:
- `.github/workflows/deploy-frontend.yml`

### Option 2: Static frontend + backend

If you want the contact form to send real email, deploy the repository to a Node host such as:
- Vercel
- Railway
- Render

Provide SMTP credentials as environment variables and the contact form will send email through the backend.

## SEO and Google visibility

To improve search visibility:
- Use a meaningful page title and description
- Add a custom domain if possible
- Submit your site to Google Search Console
- Use your name and portfolio keywords consistently
- Share your portfolio on LinkedIn, GitHub, and developer communities
- Keep content updated and mobile-friendly
- Add `robots.txt` and `sitemap.xml` to help search engines index the site

## Notes

- The contact form falls back to `mailto:` if the backend is not available or if SMTP is not configured.
- For a trusted email flow, configure SMTP credentials in `backend/.env` and start the backend with `cd backend && npm start`.
- The resume download is served by the backend at `/api/resume`, so make sure `frontend/resume.pdf` exists or replace it with your own resume.

## Phase 8–12 readiness

The current source is prepared for the remaining portfolio work:

- **Phase 8 — Testing:** responsive layout, navigation, project buttons, resume links, and contact-form behavior should be tested locally and on the final deployment URL.
- **Phase 9 — Content verification:** portfolio content is aligned with the supplied resume where the resume provides the source of truth. The portfolio now shows **400+ LeetCode problems**. PulseCare keeps its GitHub repository link and does not show an unpublished live-demo URL.
- **Phase 10 — Deployment:** push the final source to GitHub and deploy the frontend. The existing Node/Express backend can be deployed separately when SMTP environment variables are configured.
- **Phase 11 — Custom domain & SEO:** connect the final domain first, then set the canonical URL, Open Graph image URL, sitemap absolute URL, and Search Console property. A placeholder sitemap URL is intentionally not shipped.
- **Phase 12 — Final professional review:** run a final recruiter-facing review for accessibility, performance, mobile responsiveness, content consistency, and broken links before calling the portfolio production-ready.

### Deployment safety

Do not commit SMTP credentials. Use `backend/.env.example` as the configuration template and set the real values only in the deployment environment.

## Contact form email backend

The contact form is fully connected to the Express backend at `/api/contact`. It uses Nodemailer over SMTP, validates and limits submissions, includes a honeypot field, and sends successful enquiries to `RECEIVER_EMAIL` with the visitor's email in `Reply-To`.

For production, deploy the included `render.yaml` so the frontend and Express API run on the same origin. Add the SMTP environment variables from `backend/.env.example` in the hosting dashboard. **Do not commit SMTP credentials.** See `MAIL_SETUP.md` for the exact Gmail App Password setup.

The backend intentionally does not contain a real SMTP password. The only remaining mail configuration is adding your private Gmail App Password to the deployment environment.
