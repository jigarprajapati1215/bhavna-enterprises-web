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
4. **WhatsApp quote** on every product card, size row and Size Finder result.
5. **Animated Cut-Aways** — looping 3D clips for O-ring, oil seal, U seal, wiper and star
   coupling (`src/data/cutaways.ts`, `public/videos`).
6. **Industry views** — Earthmoving, Pumps & Water, Dairy & Food, Pharma, Sugar, Steel, Automobile.
7. **PDF Catalogue** — `/catalogue` print view (window.print + `@media print`) listing all
   categories with sizes and materials, no prices.
8. **Instagram Reels** — vertical promo cards linking to @bhavnagrp.
9. **Our Esteemed Customers** — industry-grouped wall on Home and a dedicated Customers page.
10. **AI assistant** — chat on the home page that answers in English, Hindi and Gujarati, suggests
    products with photo links and hands the visitor over to WhatsApp. See below.

## AI assistant

The browser talks to `api/chat.ts`, which runs on the server and calls Claude (`claude-opus-5-6`).
It knows only what is in `src/data`: `server/knowledge.ts` builds its instructions from those files,
so changing a product, size or phone number there updates the assistant too. Its rules are at the
top of `server/knowledge.ts`; the greeting and suggested questions are in `src/data/chat.ts`.

It needs a Claude API credential, which must stay on the server:

- **Local:** `ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart`
  To use a key, copy `.env.example` to `.env.local` and fill it in.
- **Vercel:** add `ANTHROPIC_API_KEY` under Settings → Environment Variables, then redeploy.

Never give the key a `VITE_` or `NEXT_PUBLIC_` name: that publishes it. Every reply costs money, so
set a monthly spend limit in the Claude Console. The per-visitor limits in `api/chat.ts` are counted
separately by each running copy of the function, so they slow abuse down but do not cap the bill.
`npm run preview` serves only the static site, so the assistant shows as unavailable there.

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