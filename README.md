# Shifa Naik — Portfolio

A single-page developer portfolio built around an API/backend-engineer visual language: the hero renders as a live JSON response, projects are presented as REST endpoints, and work history reads as a changelog. Plain HTML/CSS/JS — no framework, no build step.

**Live site:** _add your GitHub Pages URL here once deployed_

## Structure

```
portfolio/
├── index.html
├── css/style.css
├── js/script.js
└── assets/Shifa_Naik_Resume.pdf
```

## Run locally

No build step needed — just open `index.html` in a browser, or serve it:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy to GitHub Pages

1. Push this folder to a new GitHub repo (e.g. `shaikhshifa/portfolio`, or `shaikhshifa.github.io` if you want it at the root of your GitHub Pages domain).
2. On GitHub, go to the repo's **Settings → Pages**.
3. Under **Source**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then **Save**.
4. GitHub will give you a live URL within a minute or two — usually `https://your-username.github.io/repo-name/` (or just `https://your-username.github.io/` if the repo is named `your-username.github.io`).

## Customizing

- **Content:** edit the text directly in `index.html` — it's organized into clearly labeled `<section>` blocks (`#about`, `#skills`, `#projects`, `#experience`, `#contact`).
- **Projects:** each project is an `.endpoint-card` — copy the block, update the method/path/status badges, description, tags, and link.
- **Colors/fonts:** all design tokens (colors, fonts, spacing) are defined as CSS custom properties at the top of `css/style.css` under `:root`.
- **Resume:** replace `assets/Shifa_Naik_Resume.pdf` with an updated version any time — the download link in the nav points to that exact filename.

## Accessibility notes

- Respects `prefers-reduced-motion` (the hero's typing animation is skipped for users who've enabled that setting).
- Visible focus outlines on all interactive elements for keyboard navigation.
- Mobile nav is fully keyboard- and screen-reader-accessible (`aria-expanded`, `aria-controls`).
