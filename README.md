# Bhavna Group — B2B sales tool (demo)

A mobile-first B2B sales web application for **Bhavna Enterprises (Bhavna Group)**, an industrial
rubber products and seals manufacturer in Ahmedabad, India (est. 1970; manufacturing unit Bhavna
Polymers, est. 1995).

Built with Vite + React + TypeScript + Tailwind CSS.

## Features

1. **Size Finder** — accepts plain sizes (`35 x 52 x 7`) and labelled sizes (`ID 45 CS 3.5`,
   `ID 40 OD 55 W 8`), quick-try chips, instant matches with materials and WhatsApp quote buttons.
2. **One-step photo enquiry** — camera capture / gallery upload with live preview; prepares a
   pre-filled WhatsApp link and a pre-filled mailto link. The buyer attaches the photo manually.
3. **Material Selector** — fluid + temperature range → NBR, EPDM, Viton, Silicone or PU with a
   one-line technical reason.
4. **Measure Guides** — illustrated SVG step-by-step guides for O-ring, oil seal, U seal, flat ring
   and hose.
5. **WhatsApp quote** on every product card, size row and Size Finder result.
6. **Animated Cut-Aways** — CSS/SVG animations for O-ring, oil seal, U seal and wiper.
7. **Industry views** — Earthmoving, Pumps & Water, Dairy & Food, Pharma, Sugar, Steel, Automobile.
8. **PDF Catalogue** — `/catalogue` print view (window.print + `@media print`) listing all 21
   categories with sizes and materials, no prices.
9. **Instagram Reels** — vertical promo cards linking to @bhavnagrp.
10. **Our Esteemed Customers** — industry-grouped wall on Home and a dedicated Customers page.

## Important

All product sizes, technical specifications, material ranges and customer names are
**illustrative demo data**. Customer names are fictional examples, not verified customer
relationships. Contact details are demo details supplied for this build.

## Scripts

```bash
npm install
npm run dev      # development
npm run build    # type-check + production build
npm run preview  # preview the production build
```