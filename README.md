# Monochrome Portfolio

A static portfolio website — *Cinematic Monochrome Gallery* design system.
Pure HTML, CSS, and vanilla JavaScript. No build step, no framework, no backend.

## Structure

```
portfolio/
├── index.html    # page structure / content
├── style.css     # all styling (design tokens + components)
├── script.js     # interactions (nav scroll, filter, copy email)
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

Every image area is a grainy monochrome placeholder with a `.frame` class and an
`ASSET-xx` label showing the recommended size. To use real photos:

1. Add your `.webp` files (e.g. an `assets/` folder).
2. Replace the `<div class="frame …">` blocks with `<img>` (or set a real
   `background-image` on `.frame`).

| Code | Where | Recommended size |
|------|-------|------------------|
| ASSET-01 | Hero background | 2560×1440 (16:9) |
| ASSET-02 | 3 hero preview cards | 800×500 (16:10) |
| ASSET-03 | Portfolio grid (9) | 1200×900 (4:3) |
| ASSET-04 | Capability cards (4) | 800×1000 (4:5) |
| ASSET-05 | About portrait | 1000×1250 (4:5) |

## Customize

- Text/projects: edit `index.html`.
- Colors/spacing/type: edit the `:root` tokens in `style.css`.
- Interactions: edit `script.js`.

## Deploy

Drop the folder on any static host — GitHub Pages, Netlify, Vercel, Cloudflare Pages.
