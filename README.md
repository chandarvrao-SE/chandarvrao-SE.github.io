# Chandar V Rao — Portfolio Website

A premium dark portfolio site. Single page, no build step, opens in any browser.

**Tech:** Pure HTML / CSS / JavaScript. No frameworks. No npm. No build.

---

## Files

```
portfolio/
├── index.html      The page
├── styles.css      All design
├── script.js       Spotlight, scroll, animations
├── resume.pdf      (add your own — placeholder for now)
└── README.md       This file
```

---

## Run It Locally

Two ways. Pick whichever is easier.

### Easiest — just double-click

1. Open the `portfolio` folder in File Explorer
2. **Double-click `index.html`**
3. It opens in your default browser

Done. The site runs locally with no server needed.

### Better — use a local server (recommended for testing)

A simple HTTP server avoids any potential CORS quirks. If you have Python (you do):

```powershell
cd C:\Software_Github\portfolio
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser.

To stop: `Ctrl + C`.

---

## Customize

Everything you'd want to edit lives in `index.html`. Search for these strings:

| Find | Change to |
|---|---|
| `chandarvrao@gmail.com` | Your email (if different) |
| `+1 (512) 300 3092` | Your phone |
| `chandarvrao-SE` | Your GitHub username |
| `/in/chandarvrao` | Your LinkedIn |
| `Austin, TX` | Your city |

---

## Add Your Resume PDF

1. Take your `Chandar_V_Rao_Resume.docx`, save as PDF
2. Rename to `resume.pdf`
3. Drop it in the same folder as `index.html`
4. The nav "Resume" button auto-downloads it

---

## Deploy to the Internet (Free)

### Option A — GitHub Pages (Recommended)

1. Create a new GitHub repo named `chandarvrao-SE.github.io` *(exact name, case-sensitive)*
2. Push these files to that repo:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "Portfolio site"
   git remote add origin https://github.com/chandarvrao-SE/chandarvrao-SE.github.io.git
   git push -u origin main
   ```
3. Wait 1–2 minutes
4. Your site is live at **https://chandarvrao-SE.github.io**

### Option B — Vercel (1-click)

1. Go to **vercel.com** → sign up with GitHub
2. Click **Add New Project** → import this folder (or the GitHub repo from above)
3. Click **Deploy**
4. Done — you get a URL like `chandarvrao-portfolio.vercel.app`

### Option C — Netlify (drag-and-drop)

1. Go to **netlify.com** → drop your `portfolio` folder onto the page
2. Done

---

## What's in the Design

- **Typography:** Instrument Serif (headlines) + Inter (body) + JetBrains Mono (code/labels)
- **Palette:** Near-black background, warm ivory text, deep teal + muted gold accents
- **Effects:** Cursor-following gold spotlight, subtle animated grain, scroll progress bar at top, floating code card in hero, terminal mockup in the featured project, grid-line hero background
- **Sections:** Hero · About · Skills · Projects (1 featured + 3 cards) · Experience timeline · Credentials · Contact · Footer
- **Mobile responsive:** Single-column layout under 768px, nav links collapse
- **Performance:** Zero JS dependencies, lazy fonts, no images — loads in under 200ms

---

## Sections Built

1. **Hero** with animated title, live availability indicator, 4 stats, and a tilted floating code card showing your current role
2. **About** with two-column editorial layout
3. **Skills** in a 6-cell grid: Languages · Backend · Frontend · Databases · Cloud/DevOps · ML/Tooling
4. **Projects:** Folio (featured with terminal mockup and live metrics) + 3 planned project cards
5. **Experience timeline** with bullet-point achievements for Cisco and Wipro
6. **Credentials grid:** 2 degrees + 2 certifications
7. **Contact** with 4 large hoverable links (email, LinkedIn, GitHub, phone)
8. **Footer** with brand mark and location

---

## Next Steps

- Add real screenshots to the project cards (drop images in folder, reference in `index.html`)
- Build out the case study pages for the planned projects
- Add Google Analytics or Plausible if you want visitor tracking

Good luck on the job hunt. 🎯
