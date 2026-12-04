# portfolio-website

Personal portfolio for Kevin Ngo: a static, dependency-free site (HTML, CSS, a few lines of JS).

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

Opening `index.html` directly also works, but browsers block local font files over `file://`, so the
system fallback font is used.

## Structure

- `index.html`: content and semantic structure
- `style.css`: design system (tokens at the top) and section styles
- `script.js`: footer year and active-section highlighting in the nav
- `assets/fonts/`: self-hosted Inter and JetBrains Mono (SIL Open Font License)
- `assets/favicon.svg`
- `assets/kevin-ngo.webp` / `.jpg`: portrait (WebP with JPEG fallback)

## Design system: Onyx & Forest Green

All colors, type sizes, and spacing come from CSS custom properties in `:root` in `style.css`.
Components use the semantic tokens (`--color-bg`, `--color-accent`, and so on), not raw hex values.
`--color-accent-quiet` (#527D60) is 3.97:1 on the background, so use it only for decoration, never text.
