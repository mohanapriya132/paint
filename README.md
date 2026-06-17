# Pigment — Premium Paint E-Commerce Home Page

A modern, colorful, fully responsive home page for a premium paint brand,
built with **React 18**, **Vite**, and **Tailwind CSS**.

## Design concept

- **Palette** — warm canvas background (`#FAF7F0`) with ink-dark text (`#1C1B1F`)
  and four paint-chip accents: vermilion, ochre, teal and cobalt — each used
  consistently to color-code a product, category or testimonial.
- **Type** — `Fraunces` (display serif) for headlines, `Inter` for body copy,
  and `JetBrains Mono` for paint codes, eyebrows and labels — echoing how
  paint tins print shade codes.
- **Signature element** — a fanned deck of paint-swatch cards in the hero,
  with one card gently floating and "dripping," plus a reusable flat-illustration
  paint-tin SVG used across every product card.

## Folder structure

```
frontend/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── data/
│   │   ├── products.js
│   │   ├── categories.js
│   │   └── reviews.js
│   └── components/
│       ├── Icons.jsx
│       ├── PaintCan.jsx
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── Categories.jsx
│       ├── Products.jsx
│       ├── Reviews.jsx
│       ├── Brands.jsx
│       ├── OfferBanner.jsx
│       └── Footer.jsx
```

## Sections

1. **Navbar** — sticky, swatch-dot logo, anchor links, search/account/cart, mobile menu.
2. **Hero** — headline, CTAs, stat row, fanned paint-swatch visual.
3. **Categories** — "Shop by Space" grid of six colorful tiles.
4. **Products** — bestselling paint cards with shade swatches, ratings, pricing.
5. **Reviews** — customer testimonials with star ratings and shade tags.
6. **Brands** — auto-scrolling strip of stockist/partner wordmarks.
7. **Offer Banner** — live countdown promo banner.
8. **Footer** — newsletter signup, link columns, social icons.

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Then open the printed local URL (typically `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Notes

- All product, category and review content is placeholder copy — swap in
  real data, prices and images as needed.
- `PaintCan.jsx` renders a flat-color SVG illustration so the page has no
  external image dependencies; replace it with real product photography
  by swapping the `<PaintCan />` usage in `Products.jsx`.
