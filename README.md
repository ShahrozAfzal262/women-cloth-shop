# Block & Loom: Women's Clothing Shop (React + Vite)

Run `npm install`, then `npm run dev`.

- `public/images`: product photos (`w1.webp` … `w11.jpg`); background-free cut-outs in `public/images/cut`. Use `.jpg`, `.png` or `.webp`, not `.jfif` (the dev server sends `.jfif` without an image type, so browsers may not show it).
- `src/data/data.js`: products, prices, categories, the three "acts" and journal posts. Change names, prices or images here.
- `src/components`: one file per section (Hero 3D ring, Marquee, Categories, Acts, ProductRail, Spotlight, Journal, Footer) plus the size modal, bag drawer and 3D viewer.
- `src/lib/lenis.js`: smooth scrolling.
- `src/hooks/useReveal.js`: fades sections in as they scroll into view.
