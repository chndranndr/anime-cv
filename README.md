# Chandra Aji Anindra: portfolio

A manga-styled (shōnen ink) portfolio for freelance clients, with a plain résumé lane for recruiters.

## Run

```sh
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Edit content

All text lives in `src/data/profile.ts`. The home page, `/resume` and the PDF all read from it.

## Common tasks

| Task | How |
|---|---|
| Use your own pixel avatar | Put a square PNG at `public/avatar.png` and rebuild. Without it, a hand-drawn 16×16 placeholder is shown. |
| Regenerate the résumé PDF | `npm run build && npm run pdf` writes `public/chandra-aji-anindra-cv.pdf` (needs Edge or Chrome). |
| Added Japanese text? | `npm run jp-font` rebuilds the tiny Dela Gothic One glyph subset in `public/fonts/`. |
| Replace a project screenshot | Swap the file in `public/work/`. Set `dark: true` on its image in `profile.ts` if the UI is dark. |

## Motion

`<html data-motion="on|off">` is set before first paint from the visitor's choice (the `--no-anime` button) or `prefers-reduced-motion`. With motion off, every effect is removed and all content is plain and readable; nothing depends on JavaScript to become visible.

Effects: GSAP (SplitText, ScrollTrigger), three.js `AsciiEffect`, Paper Shaders (`Dithering` behind Contact, plus a custom `ShaderMount` fragment shader in `src/components/DitherLines.tsx` for the animated dithered speed lines), rough-notation, cli-spinners, and vendored [sakuga-vfx](https://github.com/finktheartist/sakuga-vfx) (MIT) and [piixpal](https://github.com/diiviikk5/Piixpal) (MIT) in `public/`.
