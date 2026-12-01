# Portfolio Contact Email Setup

The portfolio contact form is wired to `POST /api/contact` and uses Nodemailer + SMTP.
It sends every valid submission directly to `RECEIVER_EMAIL` and sets the visitor's email as `Reply-To`.

## Local setup

1. Copy `backend/.env.example` to `backend/.env`.
2. Set `SMTP_USER` to the Gmail account that will send the messages.
3. Set `SMTP_PASS` to a Gmail **App Password** for that account. Do not use the normal Gmail password.
4. Keep `RECEIVER_EMAIL=rajputprincesingh536@gmail.com` (or change it to the mailbox where you want portfolio enquiries).
5. Run:

```bash
cd backend
npm ci
npm start
```

Open `http://localhost:3000` and submit the contact form.

## Production deployment

The included `render.yaml` is configured to deploy the Express backend and frontend together. This keeps `/api/contact` on the same origin as the portfolio, so the browser does not need a separate API URL.

Add these environment variables in Render:

- `RECEIVER_EMAIL`
- `SMTP_USER`
- `SMTP_PASS`
- `SMTP_FROM`
- `FRONTEND_ORIGIN` (set to the final portfolio URL; during initial setup `*` can be used temporarily)

`SMTP_HOST=smtp.gmail.com` and `SMTP_PORT=465` are already defined by `render.yaml`.

## Gmail App Password

The Gmail account used for sending should have 2-Step Verification enabled. Create an App Password in the Google Account security settings and put the generated 16-character value into `SMTP_PASS`.

Never commit `backend/.env` or the App Password to GitHub.

## What happens when someone submits the form

1. Browser validates the form.
2. Browser sends JSON to `/api/contact`.
3. Backend validates the fields and rate-limits submissions.
4. Nodemailer sends the enquiry to `RECEIVER_EMAIL`.
5. `Reply-To` is set to the visitor's email, so you can reply directly from Gmail.
6. The form shows a success message only after the SMTP server confirms delivery acceptance.

If SMTP is not configured, the form shows an error instead of falsely claiming that the message was sent.
