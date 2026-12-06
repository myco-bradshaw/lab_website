# Alexander J. Bradshaw: personal and lab website

Static site for Dr. Alexander J. Bradshaw, mycologist and evolutionary biologist (Clark University and The Ohio State University). Plain HTML, CSS and JavaScript: no build step, no dependencies beyond Google Fonts.

## Structure

```
index.html          home: intro, about, research overview, recent news, selected papers
research.html       the five research programs
publications.html   full publication list with first-author filter
teaching.html       teaching, mentoring, prospective students
news.html           news and press
contact.html        email, address, profiles, CV
css/style.css       design tokens at the top (:root), then layout
js/site.js          spore-print generator, mobile menu, publication filter
images/             photos and favicon
.nojekyll           tells GitHub Pages to serve files as-is
```

Every page repeats the same header and footer. If you add or rename a page, update the `<nav>` in all six files.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Publish with GitHub Pages

1. Merge this branch into `main`.
2. In the repo, open **Settings → Pages**.
3. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
4. After a minute the site is live at `https://myco-bradshaw.github.io/lab_website/`.

### Moving mycobradshaw.com over

1. In **Settings → Pages → Custom domain**, enter `www.mycobradshaw.com` and save (GitHub adds a `CNAME` file).
2. At your domain registrar, point `www` to `myco-bradshaw.github.io` with a CNAME record, and add the four GitHub Pages A records for the apex domain (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`).
3. Once the certificate is issued, tick **Enforce HTTPS**.
4. Disconnect the domain from Google Sites.

Check GitHub's current Pages documentation before changing DNS; the IPs above are the ones GitHub published as of 2026.

## Editing content

| To change | Edit |
|---|---|
| Name, statement, positions, bio | `index.html` |
| Research programs | `research.html`, one `<article class="program">` each; update the short summaries on `index.html` too |
| Papers | `publications.html`: copy an `<li>`; add `class="first"` for first-author papers and update the counts at the top |
| News and press | `news.html`, newest first; copy the three newest items onto `index.html` |
| Colours and fonts | `:root` in `css/style.css` |

## Photos

The photos in `images/` were cropped from the old research-interests graphic and are low resolution. Replace them with originals at the same file names (roughly 800 px on the long side is plenty):

- `field-collecting.jpg`: portrait in About
- `fungarium-sampling.jpg`, `psilocybe-in-grass.jpg`: Research gallery

## Design notes

The palette comes from *Psilocybe*: text is set in the purple-brown of its spore print and links use the blue of a bruised stipe. The hero image is a spore print drawn fresh in the browser on every visit. Type is Schibsted Grotesk for headings and Literata for reading text.

## License

See [LICENSE](./LICENSE).
