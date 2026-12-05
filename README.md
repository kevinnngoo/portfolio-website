# portfolio-website

Personal portfolio for Kevin Ngo. A static site with no build step: HTML, CSS, and a small amount of JavaScript.

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly also works, but browsers block local font files over `file://`, so the
system fallback font is used.

## Structure

- `index.html`: content, metadata (title, description, canonical, Open Graph, JSON-LD)
- `style.css`: design tokens in `:root`, then layout and section styles
- `script.js`: footer year, active-section highlighting, and the mobile menu
- `assets/`: self-hosted Inter and JetBrains Mono (SIL Open Font License), portrait (WebP with JPEG fallback), favicon
- `vercel.json`: long-lived cache headers for fonts (used only when the site is served by Vercel)
- `_config.yml`: keeps `tests/` and repository files out of the GitHub Pages build
- `tests/`: regression checks (not deployed)

## Tests

```sh
cd tests
npm ci
npx playwright install chromium        # or: firefox webkit
npm test                               # Chromium
BROWSERS=chromium,firefox,webkit npm test
```

The suite starts its own local server and checks:

- **Mobile menu** at 320, 360, 390, and 430px, plus 305, 345, 375, and 415px (simulating a reserved scrollbar):
  - accessible name and expanded state
  - closed links can't be focused
  - mouse, touch, Enter, and Space each toggle exactly once
  - all links visible with 44px+ tap targets
  - focus order and focus rings
  - Escape returns focus to the button
  - each link lands below the sticky header
  - resizing between mobile and desktop
- **Layout** at 305–1440px: no horizontal overflow, email on one line, fonts and portrait load, no missing assets or console errors, and axe-core WCAG A/AA.
- **Document**: title, description length, canonical and Open Graph URLs, JSON-LD, and the expected external links.

GitHub Actions runs the suite in Chromium, Firefox, and WebKit on every pull request (`.github/workflows/tests.yml`).

## Design system: Onyx & Forest Green

All colors, type sizes, and spacing come from CSS custom properties in `:root` in `style.css`.
`--color-accent-quiet` (#527D60) is 3.97:1 on the background, so use it only for decoration, never text.
