# Fahad Akhtar (`Faxad-dev`) — Developer Portfolio

Dark glassmorphic developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Motion**, and a **Nodemailer + Gmail SMTP** backend supporting both **Vercel Serverless Functions** (`/api/contact.js`) and **Express** (`server.ts`).

---

## Project Structure

```text
├── api/
│   └── contact.js             # Vercel serverless contact endpoint (Nodemailer Gmail SMTP)
├── public/
│   ├── assets/                # Profile portrait assets
│   ├── Fahad-Akhtar-CV.pdf    # Downloadable CV PDF
│   └── favicon.svg            # SVG site icon
├── src/
│   ├── assets/images/         # Project cover artwork
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky blurred header with active section highlight & mobile drawer
│   │   ├── Hero.tsx           # Name, animated typing role, glowing avatar, CV download, socials
│   │   ├── About.tsx          # Bio, NFC IET Multan education card, tabular quick stats
│   │   ├── Skills.tsx         # 4 grouped skill categories with animated progress bars
│   │   ├── Projects.tsx       # Filterable project grid + accessible case-study modal
│   │   ├── Contact.tsx        # Validated contact form + honeypot + direct email panel
│   │   └── Footer.tsx         # Copyright, social links, back-to-top button
│   ├── data/portfolio.ts      # Owner profile, stats, skills, and projects
│   ├── index.css              # Tailwind CSS v4 + glassmorphism tokens + reduced-motion rules
│   └── App.tsx                # Root layout wrapped in <MotionConfig reducedMotion="user">
├── index.html                 # SEO, Open Graph, Twitter Cards, <noscript> fallback
├── server.ts                  # Express + Vite middleware server sharing /api/contact.js
├── vercel.json                # SPA rewrite excluding /api/*
└── .env.example               # Environment variable template
```

---

## 1. How to Create a Gmail App Password

Standard Gmail passwords are rejected by Google SMTP. You need a dedicated 16-character **App Password**:

1. Sign in to your Google Account at [myaccount.google.com/security](https://myaccount.google.com/security).
2. Enable **2-Step Verification** if it is not already turned on (App Passwords are hidden until 2SV is active).
3. Search for **App passwords** in the top Google Account search bar (or visit [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)).
4. Enter an app name such as `Portfolio Contact Form` and click **Create**.
5. Copy the 16-character password displayed in the modal (remove spaces when pasting into `.env` or Vercel, e.g. `abcdabcdabcdabcd`).

---

## 2. Environment Variables

Create a local `.env` file (never commit it to Git) based on `.env.example`:

```env
EMAIL_USER=your-gmail@gmail.com
EMAIL_PASS=your16charapppassword
ADMIN_EMAIL=faadaali.98@gmail.com
SEND_AUTO_REPLY=false
```

| Variable | Purpose |
| --- | --- |
| `EMAIL_USER` | Gmail address authenticating with `smtp.gmail.com` |
| `EMAIL_PASS` | 16-character Gmail App Password |
| `ADMIN_EMAIL` | Destination inbox that receives visitor messages |
| `SEND_AUTO_REPLY` | Optional (`true` / `false`). Sends confirmation email back to visitor |

---

## 3. Local Development & Testing

### Option A — Express + Vite (`npm run dev`)

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

### Option B — Vercel CLI (`vercel dev`)

```bash
npm i -g vercel
vercel dev
```

### Testing `/api/contact` locally

1. **Method guard (`405`)**:
   ```bash
   curl -i http://localhost:3000/api/contact
   ```
   Returns `HTTP/1.1 405 Method Not Allowed`.
2. **Validation guard (`400`)**:
   ```bash
   curl -i -X POST http://localhost:3000/api/contact \
     -H "Content-Type: application/json" \
     -d '{"name":"A","email":"bad","subject":"Hi","message":"short"}'
   ```
   Returns `400 Bad Request` with field feedback.
3. **Real email send (`200`)**:
   Submit the form in the UI or send a valid JSON payload when `EMAIL_USER`, `EMAIL_PASS`, and `ADMIN_EMAIL` are configured. Confirm `"New Portfolio Message: ..."` arrives in `ADMIN_EMAIL` and hitting Reply addresses the visitor's email (`replyTo`).

---

## 4. Step-by-Step Vercel Deployment

1. Push your repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the detected **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`). `vercel.json` ensures `/api/contact` resolves to `api/contact.js` while all UI routes serve `index.html`.
4. Open **Settings → Environment Variables** in your Vercel project and add:
   - `EMAIL_USER`
   - `EMAIL_PASS`
   - `ADMIN_EMAIL`
   - `SEND_AUTO_REPLY` (optional: `false` or `true`)
5. Trigger **Deploy** (or **Redeploy** if adding variables after the initial build).
6. Open your live `.vercel.app` URL, scroll to **Contact**, send a real test message, and verify delivery in your inbox.

---

## 5. Troubleshooting

- **`535-5.7.8 Username and Password not accepted` (SMTP Auth Error)**:
  - Ensure `EMAIL_PASS` is a **16-character App Password**, not your normal Gmail login password.
  - Strip all spaces from `EMAIL_PASS` and verify 2-Step Verification is enabled on `EMAIL_USER`.
- **Emails landing in Spam**:
  - Because `from` uses your authenticated Gmail (`EMAIL_USER`) and sets `replyTo` to the visitor's email (instead of spoofing the visitor's domain in `From`), SPF/DKIM alignment stays intact. Mark the first test email as **Not spam** in Gmail to train inbox placement.
- **CORS or `404` on `/api/contact` after deploy**:
  - Always call the relative `/api/contact` path on the same Vercel origin so no cross-origin CORS headers are needed.
  - Confirm `api/contact.js` sits at the repository root (`/api/contact.js`) and `vercel.json` excludes `/api/` from the SPA rewrite.
- **`429 Rate limit exceeded`**:
  - `/api/contact` allows up to **3 requests per IP every 10 minutes**. Wait 10 minutes before testing again from the same IP.
