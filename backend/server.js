const express = require('express');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const RECEIVER_EMAIL = process.env.RECEIVER_EMAIL;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || '*';
const SMTP_HOST = process.env.SMTP_HOST;
const SMTP_PORT = Number(process.env.SMTP_PORT) || 465;
const SMTP_USER = process.env.SMTP_USER;
const SMTP_PASS = process.env.SMTP_PASS;
const SMTP_FROM = process.env.SMTP_FROM || SMTP_USER;

const MAX_BODY = 20 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;
const requests = new Map();

const transporter = SMTP_HOST && SMTP_USER && SMTP_PASS
  ? nodemailer.createTransport({
      host: SMTP_HOST,
      port: SMTP_PORT,
      secure: SMTP_PORT === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    })
  : null;

const frontendPath = path.join(__dirname, '..', 'frontend');
const resumePath = path.join(frontendPath, 'resume.pdf');

app.disable('x-powered-by');
app.use(cors({ origin: FRONTEND_ORIGIN === '*' ? true : FRONTEND_ORIGIN }));
app.use(express.json({ limit: MAX_BODY }));
app.use(express.static(frontendPath));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

function clean(value, maxLength) {
  return String(value || '').trim().slice(0, maxLength);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function checkRateLimit(ip) {
  const now = Date.now();
  const recent = (requests.get(ip) || []).filter(ts => now - ts < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return false;
  recent.push(now);
  requests.set(ip, recent);
  return true;
}

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    backend: true,
    emailConfigured: Boolean(transporter && RECEIVER_EMAIL),
  });
});

function sendResume(req, res) {
  if (!fs.existsSync(resumePath)) {
    return res.status(404).json({ error: 'Resume file not found.' });
  }
  return res.download(resumePath, 'Prince-Singh-Resume.pdf', err => {
    if (err && !res.headersSent) res.status(500).json({ error: 'Unable to download resume.' });
  });
}

app.get('/api/resume', sendResume);
app.get('/resume.pdf', sendResume);

app.post('/api/contact', async (req, res) => {
  if (!transporter || !RECEIVER_EMAIL) {
    return res.status(503).json({ error: 'Email service is not configured on the server.' });
  }

  if (!checkRateLimit(req.ip)) {
    return res.status(429).json({ error: 'Too many messages. Please try again later.' });
  }

  const { name, email, subject, message, website } = req.body || {};

  // Honeypot: real visitors never fill this hidden field.
  if (website) return res.status(400).json({ error: 'Invalid submission.' });

  const safeName = clean(name, 100);
  const safeEmail = clean(email, 254);
  const safeSubject = clean(subject, 150);
  const safeMessage = clean(message, 5000);

  if (!safeName || !safeEmail || !safeSubject || !safeMessage) {
    return res.status(400).json({ error: 'All fields are required.' });
  }
  if (!isValidEmail(safeEmail)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  try {
    await transporter.sendMail({
      from: SMTP_FROM,
      to: RECEIVER_EMAIL,
      replyTo: safeEmail,
      subject: `[Portfolio Contact] ${safeSubject}`,
      text: [
        `Name: ${safeName}`,
        `Email: ${safeEmail}`,
        `Subject: ${safeSubject}`,
        '',
        safeMessage,
      ].join('\n'),
    });

    return res.status(200).json({ message: 'Message sent successfully.' });
  } catch (error) {
    console.error('Contact form send error:', error.message);
    return res.status(500).json({ error: 'Unable to send your message right now.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Portfolio server running on http://localhost:${PORT}`);
  if (transporter && RECEIVER_EMAIL) {
    transporter.verify()
      .then(() => console.log('SMTP connection verified.'))
      .catch(err => console.error('SMTP verification failed:', err.message));
  } else {
    console.warn('SMTP is not configured. Contact form email sending is disabled.');
  }
});
