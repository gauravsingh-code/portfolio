# Gaurav Kushwah — Portfolio (https://portfolio-me-seven-rosy.vercel.app/)

Personal portfolio built with **React + TypeScript + Vite + Tailwind CSS + Framer Motion + Lucide React**.

Live (old static version): https://gauravsingh-code.github.io/portfolio/ — the previous HTML site is kept in `legacy/`.

## Edit content

All text, links, skills, experience and projects live in **`src/data/portfolioData.ts`**.
Replace `public/resume.pdf` to update the downloadable resume.

### Contact form (SMTP)

Each message is sent to you by email from your own address, through `api/contact.ts` (a server
function), using the HTML template in `api/_contactTemplate.ts`. SMTP details live in environment
variables, never in the site code.

1. Gmail: turn on 2-Step Verification, then create an App Password at
   https://myaccount.google.com/apppasswords.
2. Copy `.env.example` to `.env.local` and fill in your email and the App Password.
3. Restart `npm run dev` and send a test message from the form.

When deployed on Vercel, add the same variables under **Project → Settings → Environment Variables**.
The form needs a host that runs server functions (Vercel); GitHub Pages is static-only.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

Requires Node 22.12+ (see `.nvmrc`).

## Project structure

```
public/
  resume.pdf, favicon.svg
src/
  data/portfolioData.ts     all content
  components/
    Navbar.tsx  Hero.tsx  About.tsx  Skills.tsx
    Experience.tsx  Projects.tsx  Contact.tsx  Footer.tsx
    Icons.tsx               GitHub / LinkedIn SVG icons
  App.tsx                   page layout + dark/light theme state
  index.css                 Tailwind + theme colours
```

## Deploy (free)

Push this repo to GitHub first, then pick one:

**Vercel**
1. Go to https://vercel.com/new and import the GitHub repo.
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output directory `dist`.
3. Click **Deploy**. Every push to `main` redeploys automatically.

**Cloudflare Pages**
1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**, pick the repo.
2. Framework preset: **Vite** (or "None"). Build command `npm run build`, output directory `dist`.
3. Click **Save and Deploy**. Node version is read from `.nvmrc`.
