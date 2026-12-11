# public/fonts

Typefaces of the website, served first party. Fourteen files, about
301 kB on disk.

## Web typography since 2026-12-11

| Role | Family name in CSS | Files |
| --- | --- | --- |
| Headings and italics, Czech and English | `Alegreya` | `alegreya-400-normal`, `alegreya-400-italic` |
| Text, buttons, emphasis | `Alegreya Sans` | `alegreya-sans-400-normal`, `-500-`, `-700-` |
| Capital labels and navigation | `Alegreya Sans Meta` | the same Medium and Bold files |

A page loads three to five of them, 69 to 116 kB.

No font size in the site changed. `size-adjust` in `tanmay-fonts.css`
scales each family so that it sits where the earlier face sat: Alegreya
90%, Alegreya Sans 110%, Alegreya Sans Meta 86%. A browser without
`size-adjust` (Safari before 17) shows the same faces at 100%. Text is
then a little smaller, headings and labels a little larger. A simulated
run without `size-adjust` gave no page a horizontal scroll.

The five files are built by `scripts/build-fonts.py` from the unmodified
upstream files in `github.com/google/fonts`, folders `ofl/alegreya` and
`ofl/alegreyasans`, commit `021c06b794de30df58b379887af96d0f2c7ac6a5`
(Alegreya 2.009, Alegreya Sans 2.004), with fontTools 4.67.0 and brotli
1.2.1. The same inputs and versions give the same bytes.

| File | Bytes | SHA-256 |
| --- | --- | --- |
| `alegreya-400-normal.woff2` | 22392 | `e47ebfc8679f9819e7c791df40fe9a499e7aeb7034d67fba59598bf08fdbf806` |
| `alegreya-400-italic.woff2` | 22780 | `cea710c6de5cc9b1a025587f9a5ba947a606302c3dfa73e4a4dde662ac8aa0de` |
| `alegreya-sans-400-normal.woff2` | 23372 | `1cbd4b72a129d1b05ca2141cdbe4d80de3dce63c726cd2db1f2544cc5a102d58` |
| `alegreya-sans-500-normal.woff2` | 23596 | `542bfa5170c14ca9a27bc8dd995fe52be3240d6b9dc0a1b03439ddb5dd24ac8f` |
| `alegreya-sans-700-normal.woff2` | 23644 | `1f79387cbe2c1ecb54b31d4f996183262ec34fd790c954bbc44b001e87359c95` |

One deliberate difference from upstream: the digits 0 to 9 map to the
lining numerals. Upstream defaults to old-style numerals. The site was
drawn with lining numerals, and the CSS `font` shorthand resets
`font-feature-settings`, so the default lives in the files.
`font-variant-numeric` still switches to old-style or tabular numerals.

## Brand V2 faces

The nine earlier files stay here unchanged: Cormorant Garamond, EB
Garamond, DM Sans and Barlow Condensed. A test guards them byte for
byte. No page sets text in them any more. The logo is an image, and
Cormorant Garamond remains the fallback for its text form.

## Common to all

Subset to Latin-1, Latin Extended-A and the punctuation the brand sets.
The `unicode-range` in `tanmay-fonts.css` states the same coverage.

`tanmay-fonts.css` is kept by hand. `postbuild.mjs` inlines it into
every built page, so there is no extra request in production. The
`<link>` in `index.html` is what `vite dev` uses.

All families are under the SIL Open Font License 1.1, which permits
hosting, subsetting and modification. Every file carries its copyright
and licence in its name table. `OFL.txt` holds the full licence text
for Alegreya and Alegreya Sans, and the notices that came with the
packages the four earlier families were taken from.
