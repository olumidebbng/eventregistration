# ChamsAccess Innovation Summit 2026 — Landing Page

Fully self-contained static landing page. No build step, no internet required to render —
open index.html straight from disk, or upload the folder to any host.

## Structure
```
chamsaccess-summit/
├── index.html              Markup (includes the inline SVG icon sprite)
├── css/style.css           All styles + @font-face (self-hosted fonts)
├── js/script.js            Countdown, reveals, asset-network animation, form submit
├── images/
│   ├── select-arrow.svg    Dropdown chevron (CSS background)
│   └── tag-glyph.svg        Eyebrow tag glyph (CSS mask)
├── fonts/                  Self-hosted woff2 (Archivo, IBM Plex Sans, IBM Plex Mono)
└── assets/                 Empty — no local third-party libraries
```

## Fully local
- Fonts are self-hosted in /fonts and declared via @font-face in css/style.css (no Google Fonts CDN).
- The venue map is a self-contained placeholder that renders offline and links out to
  Google Maps directions on click.
- No external resource is fetched to display the page.

## Configuration
- Form endpoint + event date live at the top of js/script.js (SCRIPT_URL, EVENT_DATE).
- Replace the image placeholders (search the project for `replace`): hero photo, venue photo,
  speaker headshots, partner logos, and images/og-image.jpg for social sharing.
- Optional: to use a live embedded map, swap the map placeholder in index.html for a Google
  Maps <iframe>, or drop a static map screenshot into images/ as its background.

## Run
Just open index.html. (The form's fetch to Google still needs internet to actually submit,
but the page itself loads and works entirely from local files.)
For behavior identical to production you can also serve it: `python3 -m http.server 8000`.
