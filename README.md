# GreenList

A neighborhood board for good stuff going spare in and around Baguio. Give it away, sell it cheap, or swap it with someone nearby, and add a deadline if you need it gone by Friday.

This repo holds a **clickable front-end mockup** of GreenList running on local mock data: landing, searchable board with desktop filters and a mobile filter sheet, Google/Facebook/email sign-in and sign-up, listing detail, giver pending/given controls, My listings, saved list, and a working 1:1 Inbox. No backend, real accounts, or payments yet.

## Run it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The first load signs you in as the demo user Maya so you land in a working state.

Other scripts: `npm run build`, `npm run lint`, `npx tsc --noEmit`, `npx astryx doctor --built .next`.

## What's in this slice

- **Landing (`/`)**: a short, personal page. Pine hero with a working search form, **Browse the board** / **Post something** buttons, a live "listed right now" count, and the real Freecycle collage photo framed like a print; a first-person **"Why it started?"** story (the only place the physical shared shelf is mentioned, inspired by apartment-building shelves in Japan); **How it works** in three steps (list it, a neighbor asks, hand over in person, with no payments held); a heading-less preview built from real screenshots (a tilted browser window with `/browse` and an overlapping tilted phone with a listing, plus a small caption and two links); and one combined **Contribute to the Project** section (ideas, bug reports, donations, GitHub). Big, softly tilted rounded shapes sit behind the bands (static, `aria-hidden`, low opacity) instead of contour/ripple patterns. On narrow phones the hero is a bounded single column: the headline scales down, the Search button sits full width under the search field, the main buttons stack full width, and the preview screenshots fill the width.
- **Browse (`/browse`)**: URL-driven board: `q`, `category`, `deal` (`free` | `sale` | `swap`), `sort` (`ending` default, `newest`, `price`), `city`, and `area`. On desktop a sticky sidebar holds categories with icons, deal type, city, area, sort, and Clear filters beside a 3-column grid (4 at `xl`). On mobile you get a full-width search, a horizontal category strip, and a **Filters** bottom sheet with Clear all / Show N listings. 2-column grid on phones (cards are compact: 4:3 photo, overlaid deadline pill, DealTag, 2-line title, one meta line), empty state with a way back.
- **Sign in / Join (`/sign-in`, `/sign-up`)**: Google and Facebook buttons first, then email. Each social button opens an honest demo-account picker ("Continue as Maya / Jonah / Priya") and returns you to a safe `next` path. Sign-up asks only for name, email, city (Baguio, La Trinidad, Itogon, Tuba), and password; area/barangay is collected later when posting. A compact demo-account link replaces the old demo stack, and submitting shows a plain "Accounts aren't connected yet" note. Signed-out visitors can browse and open listings; saving, posting, and asking route through sign-in and come back.
- **Listing detail (`/listing/[id]`)**: multi-photo gallery with previous/next arrows, thumbnails, and "Photo N of M"; the gallery auto-slides every ~4.5s while idle and pauses on hover, focus, hidden tab, and reduced motion. Deal pill in pesos, optional tag chips, deadline banner (ending soon, last call, extra grace day), full listing details, giver info, a quiet **Message {giver}** button that opens a chat, and an action panel that changes with state: active, request/offer/swap sent (with **Open chat**), pending, reserved, your own listing, given, expired, or signed out. **Back to results** returns to the last Browse URL with its filters. On phones a sticky bottom action bar replaces the tab bar. The listing owner also sees a private **Listing insights** box on this page with views (visits from other people) and clicks (taps on the ask button), and the owner's own visits and taps are never counted.
- **Post an item (`/post`)**: a four-step wizard. **Photos** takes up to 7 images via file picker or drag/drop (compressed in the browser), with sample photos for quick testing, a Thumbnail badge on the first photo, **Make cover** on any other, and a remove button. **Details** covers title, description, category, standardized condition (New, Like new, Good, Fair, Needs repair), deal type (Free / For sale ₱ / Swap), price or swap-for, and up to 8 optional tags. Pick from the 18 suggestions (Furniture, Electronics, Home & kitchen, Books & media, Clothing, Outdoors, Hobbies, Repairable, Vintage, Kids, Moving, Bundle, Lighting, Decor, Kitchen, Tools, Plants, Sports) or type your own tag (up to 20 characters) and press Enter or **Add tag**; duplicates are ignored and selected tags can be tapped again to remove them. **Pickup** takes city, free-text area/barangay with suggestions, pickup note, and an optional deadline (none, 1 day, 3 days, 1 week, or custom). **Review** previews the listing, then publishing saves it to `localStorage` and opens its detail page. Posted items work everywhere seed listings do: Browse, Saved, My listings, detail management, and Inbox.
- **Pending / given (giver controls)**: on your own listing use **Manage listing** to mark it pending, available, given, or put it back on the board. Pending keeps it public with a pine **Pending** pill and pauses the deadline clock; asking is disabled with "Pending pickup". Given takes it off the public board and shows a giver note with **Put back on the board**.
- **My listings (`/my-listings`)**: your listings grouped On the board / Pending / Off the board, with request links (asker, claim summary, unread dot), compact view and click counts on each row, status actions, and a plain empty state per group. Seed listings start with sample counts; listings you post start at zero.
- **Inbox (`/inbox`, `/inbox/[threadId]`)**: one 1:1 thread per listing and neighbor. Master-detail on desktop, list → thread on phones. The thread shows the listing strip (links back to the listing), the opening claim card, message bubbles, a composer with Enter to send, and a helper line about arranging pickup and paying in person. Opening a thread marks it read; unread counts show on the header icon, the mobile Account sheet, and the tab bar.
- **Ask / offer / swap dialog**: validation, live note counter, ping-peso offer field for sales, timing-aware explanations. Sending a claim creates its thread and the sent note links straight into the chat.
- **Saved (`/saved`)**: hearted listings, with a sign-in gate when signed out and a note when saved items have come off the board.
- **Demo controls**: switch between three demo users (Maya, Jonah, Priya), reset demo data, or sign out. You can do this from the avatar menu in the header, from the Account sheet on mobile, or from the window/account links.
- **Icon-first nav**: wordmark, search (`md+`), then Browse (compass, current-page state), Saved (heart + count), My listings, Inbox (message icon + unread count), a circular avatar-only account button (no chevron; it still opens the demo-account menu), and a lime **Post** button at `lg+`. The old Baguio pill is gone from the header; city lives in Browse filters and listing metadata. Phones get the compact header plus the 5-tab bar (Home, Browse, raised Post, Saved, Account). The sticky header wrapper is lifted above card overlays, and cards isolate their hearts and pills so nothing paints over the nav.
- **Contribute to the Project (`#contribute`)**: the single place for everything visitors can do, with quick links **Share an idea · Report a bug · Make a donation · Contribute on GitHub**. **Share an idea** is a local board saved under `greenlist:feedback:v1` (max 40 items combined, 240 chars, starts empty, nothing is emailed): signed-out visitors get a sign-in prompt that returns to that section; signed-in visitors post as themselves or tick **Post anonymously** (shown as "Anonymous neighbor"), **Like** a post once per user (toggle), and remove their own posts. It shows the top 4 items, with a **See N more** button that expands all items into one scrollable panel. More items load in batches of 4 with a spinner and a **Load more** button, then finish with a plain end note. **Report a bug** is a simple card linking to `/report-bug`, with a quiet responsible disclosure link (`/security`). **Make a donation** is a compact band with Buy Me a Coffee, GCash, and GoTyme brand icons (from `public/brand/`) and a **Donation details** button to `/donate`. **Contribute on GitHub** links to `https://github.com/danny192168/Green-List` (also in the footer).
- **Report a bug (`/report-bug`)**: dedicated page with a back link, the full bug board (same local `greenlist:feedback:v1` data, sign in, anonymous posting, likes, remove own posts, and a link to open a GitHub issue), and a pointer to responsible disclosure for security problems. Sign-in returns to `/report-bug`.
- **Responsible disclosure (`/security`)**: plain-language policy for reporting security problems privately by email (`danny192168@gmail.com`) or a GitHub private vulnerability report. Covers what to include, scope and ground rules, responsible timing, and what happens next, with a clear note that there is no paid bounty program right now. Also mirrored in `SECURITY.md` and linked from the footer.
- **Donate (`/donate`)**: the full donation page: back link to `/#contribute`, the optional-donation note, three cards (Buy Me a Coffee, GCash, GoTyme) with brand icons, a "Sample" pill while a value is a placeholder in `src/lib/support.ts`, a "Link goes here soon" state for Buy Me a Coffee until configured, and copy-number buttons with "Copied" feedback for GCash and GoTyme. Below, "Not able to donate?" links to Share an idea, Report a bug (on `/report-bug`), and GitHub.
- **Timing rules**: deadlines within 24 hours surface as ending soon / last call; pending interest after a deadline triggers one extra day (grace); expired listings leave the board and the giver sees "No one claimed this one."
- **Skeletons**: every view and route has a matching animated `.gl-skeleton` shimmer state while data or code loads (static under reduced motion). Test under throttling in DevTools or with the production server: Slow 4G + disable cache on a fresh load shows the Browse sidebar/card grid, detail gallery/summary, and form skeletons before content hydrates.
- **Next slice**: accepting and declining claims, real auth/posting backend, notifications, and the account page.

## Try it

Use the **avatar menu** in the header (or the Account sheet on mobile) to switch between the demo users. Maya is the default.

**Message flows**

- Maya starts with **Inbox · 1 unread**: Jonah asked about Maya's *Painted wooden stool* (`/inbox/painted-stool__jonah`). Open it and the badge clears.
- Maya already has a thread with Priya about *Blue stoneware plates & bowls* (`/inbox/blue-stoneware__maya`) with Priya's reply waiting.
- On any listing that isn't yours, tap **Ask for it** (or **Make an offer** / **Offer a swap**) → after sending, **Open chat with {giver}** → send a message → switch to that neighbor → see the unread count and reply.
- **Message {giver}** on the detail panel opens a thread without a claim first.

**Timing and status states**

| Listing | What it shows |
| --- | --- |
| Emerald velvet sofa | Free, ending in ~4 hours (ending-soon banner, coral deadline pill); try asking for it as Maya |
| Noise-cancelling over-ear headphones | For sale, last call (under an hour) |
| Mustard reading chair | For sale, ending soon |
| Blue stoneware plates & bowls | In its grace day after a deadline; seeded thread with Priya |
| Ceramic kitchen canisters | Swap; try "Offer a swap" as Maya or Jonah |
| Round smartwatch | Reserved for Maya; compare Maya, Priya (giver), and Jonah |
| Grey metal lamp | Expired, no claim; as Maya (giver) see "No one claimed this one" |
| Painted wooden stool / knitwear bundle | No deadline ("Until it's gone"); stool has Jonah's request thread |
| Polaroid, canisters, design books, grey metal lamp | Maya's own listings; open one and use **Manage listing** to try pending / available / given / put back |

A few useful URLs: `/browse?category=furniture`, `/browse?deal=free&sort=price`, `/browse?city=Baguio&area=Trancoville`, `/browse?city=Tuba`, `/browse?q=lamp`, `/post`, `/sign-in?next=%2Fsaved`, `/my-listings`, `/inbox`, `/inbox/painted-stool__jonah`.

## Stack

- Next.js 16.5.3 (App Router, Cache Components, Partial Prefetching) + React 19.3.1 + TypeScript
- Tailwind CSS v4.3.3 bridged to Astryx tokens through `@theme inline` in `src/app/globals.css`
- [Astryx](https://astryx.design) 0.7.36 (`@astryxdesign/core`, `theme-neutral`) with the custom Market Green theme in `src/themes/greenlist/` (rebuild with `npx astryx theme build src/themes/greenlist/greenlistTheme.ts`)
- `lucide-react` icons
- Mock data layer in `src/lib/` (`mock-data.ts`, `types.ts`, `time.ts`, `display.ts`, `messaging.ts`, `store.tsx`, `clipboard.ts`, `support.ts`)

## Project docs

- `PRODUCT.md`: product truth, capabilities, brand voice, accessibility targets.
- `DESIGN.md`: the visual system: Market Green (colors, type, layout, compact card and inbox components, do's and don'ts).

## Notes

- All listings, people, and conversations are sample data for a front-end mockup; photos live in `public/photos/`.
- State (session, demo user, saved hearts, claims, listing status overrides, custom listings and their compressed photos, threads, messages, read markers) is stored under `greenlist:mock:v5` in `localStorage` and reseeds after 48 hours or via "Reset demo data." Ideas (on the landing page) and bug reports (on `/report-bug`) use their own local key (`greenlist:feedback:v1`) and are separate from the demo reset.
- Donation/support entries are placeholders until configured in `src/lib/support.ts`; GCash/GoTyme numbers and the Buy Me a Coffee link there are samples, not live accounts. The GitHub URL is real. Suggestions and bug reports are never emailed; they stay in this browser.
- The hero photo at `public/photos/hero-freecycle.jpg` is a placeholder collage from Reddit, so replace or credit it before launch. `public/preview/board-desktop.webp` and `public/preview/listing-mobile.webp` are real captures of this app (`/browse` and `/listing/emerald-sofa`) and should be refreshed if those screens change.
- Locations are Baguio and nearby towns; areas are suggestions and people can type their own place.
- Handoffs are in person. GreenList does not take payments, hold money, or arrange shipping. Prices are in Philippine pesos (`₱`).
