# Pixelytics Solutions — Website

**Building Digital Experiences. Enabling Smarter Growth.**
Web Development | AI Solutions | Data Analytics — Ahmedabad, Gujarat, India

## Tech Stack
- **Next.js 14 (App Router)** + **React 18** + **TypeScript**
- **Tailwind CSS** (custom Pixelytics charcoal-navy, emerald, and mint design tokens)
- **Framer Motion** (subtle, reduced-motion-aware UI transitions)
- **Next.js API Route (`/api/contact`)** with **Zod** validation, honeypot spam protection, rate limiting, and **Nodemailer** SMTP email notifications
- Optional standalone Express server (`server/index.js`) with follow-up scheduling

## Running Locally
```bash
npm install
cp .env.example .env.local
# Fill in SMTP credentials and site settings in .env.local
npm run dev
```
Open `http://localhost:3000`.

## Production Build
```bash
npm run build
npm run start
```
