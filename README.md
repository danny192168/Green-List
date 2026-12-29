# GreenList

A neighborhood board for good stuff going spare. Give it away, sell it cheap, or swap it with someone nearby — and add a deadline if you need it gone by Friday.

This repo currently holds the **first front-end slice** (browse, ending-soon shelf, listing detail, saved list, claim/offer/swap dialogs) running on local mock data. No backend, accounts, or credentials yet.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts: `npm run build`, `npm run lint`, `npx tsc --noEmit`.

## What's in this slice

- **Browse (`/`)**: masthead, ending-soon shelf, search, sort (ending soon / newest / lowest price), category chips, listing grid, empty state.
- **Listing detail (`/listing/[id]`)**: photo gallery, shelf-tag deal label, deadline banner (ending soon, last call, extra grace day), full listing details, giver info, and an action area that changes with state — active, request/offer/swap sent, reserved for you, reserved for someone else, your own listing, expired.
- **Ask / offer / swap dialog**: validation, live note counter, timing-aware explanations; claims persist in `localStorage`.
- **Saved (`/saved`)**: shortlist of hearted listings.
- **Demo controls**: switch between three demo users (Maya, Jonah, Priya) or reset the demo data from the header.
- **Timing rules**: deadlines within 24 hours surface as ending soon / last call; pending interest after a deadline triggers one extra day (grace); expired listings leave the board and the giver sees “No one claimed this one.” Accepting a claim, the inbox, My listings, and posting come next.

## Timing states to try

Use the **Demo as** switcher in the header (Maya is default):

| Listing | What it shows |
| --- | --- |
| Emerald velvet sofa | Free, ending in ~5 hours (ending-soon banner, coral clock strip) |
| Noise-cancelling over-ear headphones | For sale, last call (under an hour) |
| Mustard reading chair | For sale, ending soon |
| Blue stoneware plates & bowls | In its grace day after a deadline; as Maya you see a seeded request already sent; switch to Priya to see the giver's “extra day” banner |
| Ceramic kitchen canisters | Swap; try “Offer a swap” as Maya or Jonah |
| Round smartwatch | Reserved for Maya — compare Maya, Priya (giver), and Jonah |
| Grey metal lamp | Expired, no claim — as Maya (giver) see “No one claimed this one” |
| Painted wooden stool / knitwear bundle | No deadline (“Until it's gone”) |

## Stack

- Next.js 16.5.3 (App Router, Cache Components) + React 19.3.1 + TypeScript
- Tailwind CSS v4.3.3 bridged to Astryx tokens
- [Astryx](https://astryx.design) 0.7.36 (`@astryxdesign/core`, `theme-neutral`) with a custom theme in `src/themes/greenlist/` (rebuild with `npx astryx theme build src/themes/greenlist/greenlistTheme.ts`)
- `lucide-react` icons
- Mock data layer in `src/lib/` (`mock-data.ts`, `time.ts`, `store.tsx`)

## Project docs

- `PRODUCT.md` — product truth, capabilities, brand voice, accessibility targets.
- `DESIGN.md` — the visual system: Highlighter classifieds (colors, type, layout, components, do's and don'ts).

## Notes

- All listings, people, and conversations are sample data for a front-end mockup; photos live in `public/photos/`.
- State is stored under `greenlist:mock:v2` in `localStorage` and reseeds after 48 hours or via “Reset demo data.”
- Handoffs are in person. GreenList does not take payments, hold money, or arrange shipping.
