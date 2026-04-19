# Alexander Bradshaw — Personal Website

Personal and professional website for Dr. Alexander Bradshaw, mycologist and evolutionary biologist. Built as a single-page static site.

**Live site:** _to be configured (see Deployment below)_

## Structure

```
.
├── index.html              # The entire site — HTML, CSS, and JS in one file
├── images/
│   └── research-interests.png
├── README.md
├── LICENSE
└── .gitignore
```

This site is intentionally a single HTML file with no build step and no dependencies beyond Google Fonts (loaded from the CDN). Editing is as simple as opening `index.html` in any editor.

## Local preview

Just open `index.html` in your browser — that's it.

Or, if you prefer a local dev server (useful for testing on a phone on your local network):

```bash
# Python 3 (comes pre-installed on macOS and most Linux)
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

This site is a pure static site, so it works on any static host. Three easy options:

### Option A — GitHub Pages (free, simplest)

1. Push this repo to GitHub (instructions below).
2. On GitHub, go to the repo's **Settings → Pages**.
3. Under "Build and deployment", set **Source** to _Deploy from a branch_.
4. Set **Branch** to `main` and folder to `/ (root)`. Click Save.
5. Wait ~1 minute. Your site will be live at `https://<your-username>.github.io/<repo-name>/`.
6. (Optional) To use a custom domain like `mycobradshaw.com`, add your domain under **Custom domain** in the same Pages settings, then update your DNS records at your domain registrar.

### Option B — Netlify (free, drag-and-drop)

1. Go to [app.netlify.com](https://app.netlify.com/drop).
2. Drag the whole folder onto the page.
3. Done. Netlify gives you a URL immediately.

### Option C — Cloudflare Pages (free, git-integrated)

1. Push to GitHub.
2. At [pages.cloudflare.com](https://pages.cloudflare.com), connect your GitHub repo.
3. Leave build settings empty (no build step needed). Deploy.

## Editing content

All content is inside `index.html`. The file is organized into clearly labeled sections:

- `<!-- ============ HERO ============ -->` — Name, tagline, hero image
- `<!-- ============ ABOUT ============ -->` — Biography and skill icons
- `<!-- ============ MANIFESTO ============ -->` — Pull-quote
- `<!-- ============ PROJECTS ============ -->` — Psilocybe, Cyttaria, Lentinus
- `<!-- ============ NEWS ============ -->` — Dispatches list
- `<!-- ============ RESOURCES / USEFUL LINKS ============ -->` — Databases, labs, tools
- `<!-- ============ CONTACT ============ -->` — Email, CV, social links

Search the file for any of those banners to jump to that section.

## Credits

- Typography: [Fraunces](https://fonts.google.com/specimen/Fraunces), [Inter Tight](https://fonts.google.com/specimen/Inter+Tight), and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), all via Google Fonts.
- Design & code: hand-crafted single-file static site.

## License

See [LICENSE](./LICENSE).
