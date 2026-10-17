# Monochrome Portfolio

A static portfolio website — *Cinematic Monochrome Gallery* design system.
Pure HTML, CSS, and vanilla JavaScript. No build step, no framework, no backend.

## Structure

```
portfolio/
├── index.html    # page structure / content
├── style.css     # all styling (design tokens + components)
├── script.js     # interactions (nav, mobile menu, filter, reveal, copy email)
├── assets/
│   └── config.js # image paths for every slot — edit this to swap imagery
└── README.md
```

## Run locally

Just open `index.html` in a browser. Or serve it to test fonts/paths properly:

```bash
# Python
python -m http.server 8000
# then open http://localhost:8000

# or Node
npx serve .
```

## Design rules (from the spec)

- **Palette:** 100% achromatic — `#000000`, `#ffffff`, `#2f2f2f`, `#898989`, `#999999`, `#dddddd`. Only accent: `#ff8d8d` (category tag).
- **Type:** Inter (Clarkson substitute) + Instrument Serif. Weight capped at 500; display at 300.
- **Radius:** buttons `0px`, cards/images `8px`, pills `100px`. No `box-shadow`.
- All design tokens live in `:root` at the top of `style.css`.

## Replacing the placeholder images

All imagery is controlled from one file: **`assets/config.js`**.

1. Put your images in the `assets/` folder (`.webp` or `.jpg` recommended).
2. In `assets/config.js`, set the path for each slot, e.g. `'hero': 'assets/hero.webp'`.
3. Save and hard-refresh the browser (Ctrl+F5).

Empty slots (`''`) keep the grainy placeholder, and so does a path that fails to
load. Images are cropped to fit their frame (`object-fit: cover`) and fade in once
loaded; every image except the hero is lazy-loaded.

| Slot(s) in `config.js` | Where | Recommended size |
|------|-------|------------------|
| `hero` | Hero background | 2560×1440 (16:9) |
| `preview-*` (3) | Hero preview cards | 800×500 (16:10) |
| `work-*` (9) | Portfolio grid | 1200×900 (4:3) |
| `feature-*` (4) | Capability cards | 800×1000 (4:5) |

Each slot matches a `data-asset="…"` attribute on a `.frame` in `index.html`.

## Customize

- Text/projects: edit `index.html`.
- Colors/spacing/type: edit the `:root` tokens in `style.css`.
- Interactions: edit `script.js`.

## Deploy

Drop the folder on any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages.
