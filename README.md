# Dina's 25th Birthday 🎂✦

A small, self-contained celebration website — five years of friendship, eight photos, 35 candles, and one very overdue thank-you, all on one page.

**Live demo:** none yet — see *Publish it for free with GitHub Pages* below to get a real link in under two minutes.

---

## What's inside

| File         | What it does                                                                 |
|--------------|-------------------------------------------------------------------------------|
| `index.html` | All markup + styles (single page, no build step, no framework)               |
| `main.js`    | Every animation/interaction: reveals, candles, confetti, carousel, counter…   |
| `photos.js`  | The 8 photos, pre-compressed and embedded as base64 so the site needs **zero** external image hosting |

No npm, no build tools, no dependencies to install. The only external resource is a Google Fonts stylesheet link (with safe fallback fonts in case it's ever blocked).

## Preview it locally

Just double-click `index.html` — it opens straight in your browser, no server required.

(If your browser blocks local `<script src>` loading for security reasons, run a tiny local server instead from inside the folder: `python3 -m http.server 8000`, then open `http://localhost:8000`.)

## Push it to GitHub

From inside this folder:

```bash
git init
git add .
git commit -m "Dina's 25th birthday site"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Replace `<your-username>/<your-repo>` with the repo you create on GitHub (it can be empty — don't initialize it with a README on GitHub's side, to avoid a merge conflict with this one).

## Publish it for free with GitHub Pages

1. On GitHub, open your repo → **Settings → Pages**.
2. Under "Build and deployment", set **Source: Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)` → **Save**.
4. Wait ~1 minute, then your site is live at:
   `https://<your-username>.github.io/<your-repo>/`

That link is shareable with Dina directly — works on phone and desktop.

## Personalizing further

- **Friendship counter start date** — in `main.js`, search for `FRIENDSHIP_START` and edit the date (currently set to `2021-04-01`).
- **Reasons grid / letter / captions** — all plain text inside `index.html` and `main.js`, easy to find and edit (search for the section name, e.g. `Reasons You're`).
- **Colors** — all defined as CSS variables at the top of the `<style>` block in `index.html` (`--gold`, `--rose`, `--bg`, etc.) for both dark and light themes.

---

Made with care, for Dina's 25th. ✦
