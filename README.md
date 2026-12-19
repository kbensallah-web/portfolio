# Khadidja Bensallah — Portfolio

A dark, futuristic single-page portfolio. React + Vite, hand-written CSS (no UI kit),
`lucide-react` icons. Lean bundle, fully responsive, terminal-style animated hero.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

## ✅ What to fill in

Everything works out of the box with elegant placeholders. To make it fully yours,
drop these files into the **`public/`** folder (filenames must match exactly):

| File | What it is | Used for |
|------|-----------|----------|
| `public/khadidja-bensallah-cv.pdf` | Your CV / résumé PDF | "Download CV" + "Résumé" buttons |
| `public/profile.jpg` | A square photo of you | About section (falls back to a "KB" monogram if missing) |
| `public/og-image.png` | 1200×630 social preview image | Link previews on LinkedIn / X |
| `public/projects/<mono>.png` | Project screenshots (optional) | Project card thumbnails |

**Project screenshot filenames** (16:9 recommended) — use the lowercase monogram:
`d.png` (Diwan), `dz.png`, `is.png` (InnerSky), `fr.png` (FireRisk), `mf.png` (MediFlow),
`mh.png` (MedHive), `hq.png` (Headline Scorer). If a screenshot is missing, the card
shows a clean gradient monogram instead — no broken images.

### Links you may want to update

Edit **`src/data.js`**:

- `CONTACT.linkedin` — currently `https://www.linkedin.com/in/khadidja-bensallah`. Confirm this is your exact LinkedIn URL.
- Per-project `code` links point to each repo under `GITHUB_PROFILE` (github.com/kbensallah-web).
  Add the repo name when you add a new project.
- `MedHive` and `Headline Quality Scorer` have `live: null` (show "Coming Soon"). Add a URL when deployed.

All live demo links you provided are already wired in.

## Deploy to Vercel

**Option A — Dashboard (easiest)**
1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Vite: Build `npm run build`, Output `dist`. Click **Deploy**.

**Option B — CLI**
```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

`vercel.json` is already included (SPA rewrite so deep links don't 404).

## Project structure

```
src/
  components/   Nav, Hero, About, Skills, Projects, Contact, Footer
  hooks/        useReveal (IntersectionObserver scroll-in)
  data.js       all content — projects, skills, contact (edit here)
  index.css     full design system
public/         favicon + your CV / photo / screenshots
```

## Design system

Background `#0A0A0F` · Surface `#12121A` · Primary `#7C3AED` · Secondary `#06B6D4`
· Glow `#A78BFA`. Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (code).
Respects `prefers-reduced-motion`.
