---
name: GreenList
description: A neighborhood board with a compact, marketplace-familiar layout: deep pine, warm white, lime for actions, coral for deadlines only.
colors:
  pine: "#0E4B36"
  pine-deep: "#0A3828"
  pine-soft: "#E3EFE7"
  paper: "#F6F7F0"
  card: "#FFFFFF"
  ink: "#10231A"
  ink-soft: "#52635A"
  line: "#DCE5DC"
  line-strong: "#BFCDC3"
  lime: "#C9F16D"
  lime-bright: "#D7FA78"
  coral: "#FF8A70"
  coral-soft: "#FFE2DA"
  coral-ink: "#5A1D13"
  accent-focus: "#0E4B36"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "3.65rem"
    fontWeight: 900
    lineHeight: "1.02"
    letterSpacing: "-0.04em"
  heading:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 900
    lineHeight: "1.05"
    letterSpacing: "-0.035em"
  card-title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "14.5px"
    fontWeight: 800
    lineHeight: "1.22"
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: "1.55"
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: "1.1"
    letterSpacing: "0.01em"
rounded:
  tag: "999px"
  control: "8px"
  button: "8px"
  card: "10px"
  panel: "12px"
  sheet: "16px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  section: "36px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "10px 18px"
  button-primary-on-dark:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    focusRing: "{colors.lime}"
  deal-tag-free:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
  deal-tag-sale:
    backgroundColor: "{colors.pine}"
    textColor: "#FFFFFF"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
  deal-tag-swap:
    backgroundColor: "{colors.pine-soft}"
    textColor: "{colors.pine}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
  listing-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    border: "1px solid {colors.line}"
  panel:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    border: "1px solid {colors.line}"
---

## Overview

GreenList looks like a well-run neighborhood board with a practical streak and the density of a marketplace people already know: a deep pine frame, warm white pages, compact white cards with a 4:3 photo, and one lime accent for the things you can act on. Coral means one thing only: a deadline is close. Pending pickups get a pine pill and the clock pauses. The mood is calm, plain, local, and useful. It should never feel like a funnel, a coupon site, or an eco brand.

Everything sits in Baguio and nearby Benguet towns (`Baguio`, `La Trinidad`, `Itogon`, `Tuba`), with a city plus a place or barangay (`Trancoville`, `Session Road`, `Mines View`, …). Prices are in pesos (`₱1,200`).

The app is a set of clear pages:

- **Landing (`/`)**: a short, personal page: pine hero with a real search form and the real Freecycle collage photo, a first-person "Why it started?" story, how the board works in 3 steps, a heading-less preview built from real screenshots (a browser window with the board and a phone with a listing), a single combined **Contribute to the Project** section (share an idea, a simple card linking to the Report a bug page, make a donation, contribute on GitHub, plus a quiet responsible disclosure link), and the footer. No live listing cards on the landing page, and the physical shared shelf is only mentioned in the story.
- **Browse (`/browse`)**: a URL-driven board (`q`, `category`, `deal`, `sort`, `city`, `area`). Desktop gets a sticky 240px filter sidebar beside the grid; mobile gets a horizontal category strip and a Filters bottom sheet.
- **Report a bug (`/report-bug`)**: a pine-deep page with a back link to `/#contribute`, a bug icon header, the full `FeedbackBoard` for bugs (returning to `/report-bug` after sign-in), and a pointer to `/security` for security issues.
- **Responsible disclosure (`/security`)**: pine-deep header with a back link and the white body cards for report options (email `danny192168@gmail.com` and GitHub private vulnerability report), a two-column "What to include" / "Scope and ground rules" layout, a "What happens next" note (no paid bounty right now), and a "Not a security issue?" row linking to `/report-bug`, `/#share-an-idea`, and GitHub. Mirrored in `SECURITY.md`.
- **Donate (`/donate`)**: a dedicated pine-deep header with a back link to `/#contribute`, then three white cards for Buy Me a Coffee, GCash, and GoTyme (brand icons from `public/brand/`, "Sample" pills while placeholders, copy-number buttons on GCash/GoTyme), a placeholder note, and a "Not able to donate?" row linking to Share an idea, Report a bug (on `/report-bug`), and GitHub.
- **Auth (`/sign-in`, `/sign-up`)**: a split layout with Google and Facebook first, then email. Social buttons open an honest demo-account picker; sign-up collects name, email, city (town only), and password. Area/barangay is asked when posting.
- **Post (`/post`)**: a four-step posting wizard (Photos → Details → Pickup → Review) with up to 7 photos, drag/drop, cover selection, standard conditions, optional tags, city + area/barangay, pickup note, and an optional deadline. Publishing saves to the local store and opens the new listing.
- **Detail (`/listing/[id]`)**: gallery with thumbnails, optional tags, and a sticky summary panel with a mobile action bar. "Back to results" returns to the last Browse URL (filters included). Givers get a "Manage listing" menu for pending / available / given, plus a private "Listing insights" box showing views (visits from other people) and clicks (taps on the ask button). The owner's own visits and taps are ignored; seeded listings start with demo counts and new listings start at zero.
- **My listings (`/my-listings`)**: the signed-in user's listings grouped On the board / Pending / Off the board, with requests, compact view and click counts (Eye and MousePointerClick icons), and status actions.
- **Saved (`/saved`)**: the hearted shortlist, gated behind sign-in.
- **Inbox (`/inbox`, `/inbox/[threadId]`)**: one thread per listing + neighbor, master-detail on desktop and list → thread on mobile.

Motion is limited to small lifts, fades, color shifts, the listing photo carousel's idle auto-slide, and skeleton shimmer, with reduced-motion fallbacks.

## Colors

| Token | Hex | Use |
| --- | --- | --- |
| `--gl-pine` | `#0E4B36` | Header, landing hero, selected chips, For-sale tag, pending pill, own chat bubbles, links on white, focus ring on light. |
| `--gl-pine-deep` | `#0A3828` | Landing how-it-works band and the Contribute to the Project section. |
| `--gl-pine-soft` | `#E3EFE7` | Soft info fills: sent/status notes, swap note, how-it-works band, icon tiles, listing strip in a thread. |
| `--gl-paper` | `#F6F7F0` | Page background. |
| `--gl-card` | `#FFFFFF` | Cards, panels, sheets, popovers. |
| `--gl-ink` | `#10231A` | Primary text, text on lime and coral, icon strokes. |
| `--gl-ink-soft` | `#52635A` | Secondary copy that must still pass AA on white and paper (meta, helper text, nav at rest). Never use with opacity below full strength. |
| `--gl-line` / `--gl-line-strong` | `#DCE5DC` / `#BFCDC3` | Hairline borders; hover borders and stronger dividers. |
| `--gl-lime` | `#C9F16D` | The single action accent: primary buttons, Free tag, saved hearts, selected chip/filter, marker swipes, focus ring on pine. |
| `--gl-lime-bright` | `#D7FA78` | Hover shift for lime fills on dark. |
| `--gl-coral` | `#FF8A70` | Deadlines only: deadline pill overlaid on card photos, ending-soon / last-call banners, and deadline flags in My listings. |
| `--gl-coral-soft` | `#FFE2DA` | Soft deadline and expiry note fills. |
| `--gl-coral-ink` | `#5A1D13` | Text inside coral-soft fills where ink would be wrong. |
| accent-focus | `#0E4B36` | Focus outlines on light surfaces; lime outlines on pine. |

Rules:

- **Lime is never text on white.** It is a fill with ink text on top, or a highlight behind ink. On pine, lime is used for text, icons, and focus outlines.
- **Pine surfaces carry white or lime text only.** Headings inside `bg-pine` / `bg-pine-deep` sections need an explicit `text-white`, because Astryx base styles otherwise give `h1`–`h3` a dark ink color.
- **Green means "do this / free / pending pickup / yours". Coral means "time is running out".** Do not use coral for errors, sale prices, or decoration.
- **No opacity on body text.** Helper copy uses `text-ink-soft` at full strength.
- Dark mode is intentionally not implemented; the app is a single light world with `data-theme="light"` forced and `themeColor` pine.

## Typography

- **Display and headings:** Archivo (`--font-family-heading`), weights 800–900, tight negative tracking. `.gl-display` is 900, −0.04em, 1.02 line-height, `2.4rem` mobile → `3.65rem` desktop. Section headings sit at `1.6rem`–`2rem`; card titles at `14.5px` mobile / `15.5px` `sm+`, 800, two-line clamp; detail title at `2rem`–`2.6rem`.
- **Body and UI:** Public Sans. Body copy sits at `15px`–`16.5px` with relaxed leading (`1.5`–`1.6`). Helper text and meta sit at `12px`–`14px`.
- **Labels:** Archivo 700–900 sentence case, used for tags, prices, sidebar rows, form labels, and buttons. No uppercase tracked kickers above headings (the 11px uppercase Pending pill is the one status stamp, not a heading kicker).
- **Size floor:** No text below `11px`. Functional and body text uses explicit pixel sizes (not `text-xs`, which Astryx remaps to 10px). Minimum practical size is `text-[12px]` with `text-[11px]` reserved for pills and mobile tab labels.
- **Measure:** Long paragraphs are capped around `58ch`–`62ch` (listing description, giver bio, intro copy). `text-wrap: balance` applies to headings and `text-wrap: pretty` to paragraphs.

## Layout

- **Canvas:** max content width `1360px`, centered. Gutters `16px` (mobile), `24px` (sm), `32px` (lg).
- **Breakpoints:** Tailwind defaults: `640px` (sm), `768px` (md/tablet), `1024px` (lg), `1280px` (xl). Desktop (`1280–1440px`) is the primary review canvas; every screen is checked at 390px, 768px, and 1440px with no horizontal page overflow, and the landing page is checked down to 320px (280px for the hero).
- **Density:** tighter than the first pass but not cramped. Header `h-14` (56px) mobile, `60px` at `lg+`. Section vertical padding `28px`–`40px` (landing hero `28px`–`56px`). Cards use `10px`–`12px` padding and `10px` grid gaps on mobile, `12px` `sm+`. Panels use `16px`–`24px`.
- **Header (pine, sticky):** wordmark left, with no location pill; city lives in Browse filters and listing metadata. Desktop search field opens at `md+` on non-auth pages. At `lg+` the nav is icon-first: Browse (compass icon, current page state), Saved (heart + count), My listings (list icon), Inbox (message icon + unread count), each with an `aria-label` and tooltip, then the circular avatar-only account trigger (no chevron; tooltip and `aria-label` explain it) and a lime **Post** button. Signed out shows Sign in / Join. Demo-account switching lives in the avatar menu (three users with area, Reset demo data, Sign out).
- **Mobile header:** wordmark, Inbox icon with unread badge, avatar or Sign in. The full nav is the 5-tab bar below.
- **Mobile bottom tab bar (`<lg`):** Home, Browse, a raised lime Post circle (centre), Saved, Account. Account opens `AccountDialog`, a bottom sheet with links to My listings, Inbox, Saved (with counts) plus demo switching, reset, and sign out. Hidden on `/sign-in`, `/sign-up`, `/listing/*`, `/inbox/*`, and `/post`.
- **Auth pages:** `AuthShell`: light bar with wordmark and "Browse the board" back link; below `lg` a single centered form card on paper, at `lg+` a pine brand panel beside the form card. Sign-up is trimmed to name, email, city, password and a single compact demo-account link. No header search, no tab bar, no footer.
- **Landing order:** pine hero (headline "A shelf for the things you're done with", plain explanation, white search form with lime Search button, lime **Browse the board** + **Post something** buttons, live "listed right now" count line, tilted white-framed real photo `/photos/hero-freecycle.jpg` with a one-line caption; `BackdropShapes` behind) → story on paper ("Why it started?", first-person article directly below the heading capped at `560px`, the only place the physical shelf is mentioned, plus a plain note that the project is new and the ideas/bug boards are below) → how it works (pine-deep, `BackdropShapes`, 3 steps + the no-payments-in-person note) → heading-less screenshot preview on white (`BackdropShapes`: tilted browser frame with `/preview/board-desktop.webp`, overlapping tilted phone frame with `/preview/listing-mobile.webp`, small caption "Real screens from the board…", then Browse the board / Post something) → **Contribute to the Project** (pine-deep, `BackdropShapes`) → footer. Section padding is `40px` mobile / `56px` desktop. Below `640px` the hero is a bounded single column (`grid-cols-1`, so it cannot clip on narrow phones), the headline scales with `clamp(2.05rem, 10.6vw, 2.45rem)` (about 33px at 320px wide), the search form stacks a full-width Search button under the field below `400px`, and both pairs of hero/preview links go full width and stack below `460px`. Below `640px` the preview browser frame spans the full content width and the phone overlay grows to `34%` (max `170px`), then returns to `88%` / `23%` from `640px` up.
- **Browse:** page head + count above a two-column layout at `lg+`: sticky left sidebar (`240px`) and the results grid. Sidebar holds the category list with icons (All categories + 7), deal type radios (Any / Free / For sale / Swap), City select, Area select, Sort select, and Clear filters. Grid steps: 2 columns mobile, 3 at `sm`, 3 at `lg` beside the sidebar, 4 at `xl`. Mobile replaces the sidebar with a full-width search, a one-line horizontal category chip strip, and a **Filters** button showing the active count that opens a native bottom sheet (`role="dialog"`, Escape/backdrop/close, body scroll lock, sticky footer with Clear all + Show N listings). Changing city clears an area that doesn't belong to it. Empty state with a way back.
- **Detail page:** `lg` grid `minmax(0, 1fr) minmax(400px, 520px)`; rounded gallery with `lg` DealTag, circular prev/next arrows (44px), "Photo N of M" counter, and a horizontally scrollable thumbnail strip (7 photos fit without page overflow); white summary panel sticky on desktop; practical bits grid under the gallery. Below `lg`, a fixed bottom action bar sits above the tab-bar-free bottom edge.
- **My listings:** count, then three groups: On the board, Pending, Off the board (given / expired / removed). Each row is a compact card: `64px`–`80px` photo, status badge + DealTag + coral deadline flag, title link, meta line, request links (asker + claim summary + unread "NEW" dot), and giver actions (Mark as pending / Mark as available / Mark as given / Put back on the board).
- **Inbox:** at `lg+`, a `300px` conversation list beside the active thread inside one rounded panel; mobile shows the list at `/inbox` and the thread alone at `/inbox/[threadId]` with a back button. Thread height is exactly `calc(100dvh - 57px)` on mobile (header + hairline) and `calc(100dvh - 92px)` on desktop.
- **Footer:** one compact band: wordmark + one-line description, inline links (Browse, Ending soon, Saved, My listings, Inbox, GitHub, Reset demo), and the Baguio · 2026 note. Hidden on auth pages and inbox threads.

## Elevation & Depth

Depth is soft and shallow: white cards on warm white, defined by a hairline and a low shadow.

- **Cards (`.gl-card`):** `1px` `--gl-line` border, `10px` radius, `--gl-shadow-card`. Hover swaps to `--gl-line-strong` and `--gl-shadow-card-hover` with a small `-translate-y-0.5` lift (disabled under reduced motion).
- **Panels (`.gl-panel`):** `1px` border, `12px` radius, `--gl-shadow-panel`. Used on the detail summary, form cards, inbox shell, and landing info cards.
- **Soft fills (`.gl-soft`):** `--gl-pine-soft` flat tint, `10px` radius, no border, for in-panel notes (sent request, swap note, giver note, opening claim card).
- **Sheets and dialogs:** white, `16px` top or full radius, `--gl-shadow-panel`. Bottom sheets get a small grab handle and safe-area padding. Popover menus use a `12px` radius and `6px` inner padding; their optional header/footer blocks bring their own padding so rows never touch the edge.
- **Layers (z-index):** card overlays (`z-10` status pills, `z-20` heart) sit inside each card's own stacking context (`isolate` on `ListingCard`, `DeadlineTicket`, and the detail gallery figure); stretched links stay at `z-0`; the sticky header, mobile tab bar, and detail action bar share `z-40`. Astryx's `.astryx-app-shell-header` wrapper defaults to `z-index: 1`, which traps the header below page cards, so `globals.css` lifts it to `z-index: 40 !important`. The Browse filter sheet and small header tooltips use `z-50` inside their own stacking contexts; Astryx dialogs and menus render above everything.
- **Sticky header / tab bar:** bottom hairline and soft shadow; translucent white tab bar with backdrop blur.
- **No colored glow halos or radial spotlight gradients** behind heroes or sections.

## Shapes

- **Radii:** pills for tags/chips/badges/status (`999px`); inputs, selects, buttons, and small controls `8px`; cards `10px`; panels `12px`; sheets/dialogs `16px`; avatars and icon bubbles are circles. The Astryx theme uses `radius: { base: 5, multiplier: 1.15 }`.
- **Borders:** `1px` hairlines for cards, panels, inputs, and dividers; `border-line-strong` on hover, selected chips, and stronger separations. No heavy ink outlines.
- **Marker swipes (`.gl-mark`, `.gl-mark-coral`):** lime (or coral) slab behind a single word or short phrase with slight negative inline margin and `box-decoration-break: clone`. Used on hero/closing headlines, page titles and empty states, never whole lines of body copy.
- **Wordmark:** lime rounded-square tile holding a dark tag icon, paired with Archivo 900 text; light variant on pine, pine variant on white.

## Components

- **Astryx theme** (`src/themes/greenlist/greenlistTheme.ts`) extends `theme-neutral`, maps semantic tokens to the Market Green palette, sets Public Sans/Archivo, and rounds inputs/buttons/selectors to `8px`, badges to `4px`, and popover menus to `12px`. Rebuild after edits: `npx astryx theme build src/themes/greenlist/greenlistTheme.ts`. Tailwind reads the same tokens through `@theme inline` in `src/app/globals.css`.
- **Astryx components in use:** `AppShell`, `Theme`, `Button`, `Dialog`/`DialogHeader`, `TextInput`, `TextArea`, `DropdownMenu`, `Avatar`, `Badge`. No Astryx `Select`; city/area/sort pickers use a styled native `<select>` for mobile ergonomics.
- **DealTag** (`src/components/DealTag.tsx`): the deal pill used everywhere a price/terms label appears. Free = lime pill, ink text; For sale = pine pill, white text (`₱1,200`); Swap = pine-soft pill, pine text with an opposing-arrows icon. Sizes `sm`, `md`, `lg`.
- **SaveButton**: `44px` touch target on mobile, `40px` at `sm+`; white circular button with a heart outline at rest, lime fill with filled ink heart when saved; `aria-pressed`. Signed out, it renders as a link to `/sign-in?next=/listing/[id]`.
- **ListingCard**: `.gl-card` with a 4:3 photo, heart top-right, and two possible overlaid pills: a pine **Pending** pill top-left (no deadline pill; the clock is paused), or a coral **deadline** pill bottom-left with a clock icon and a short flag (`4h left`, `Last call · 38m left`, `Extra day · 21h left`). Body: DealTag first, two-line clamped title as a full-card stretched link, then one truncated meta line (`Area, City · condition`). No avatar footer. `headingLevel` prop: `h3` on landing/saved grids, `h2` on Browse under the page `h1`.
- **DeadlineTicket** (EndingSoonShelf): horizontal white ticket card, compact photo with a `sm` DealTag, title, giver · area, and a full-width coral clock strip with clock icon and flag text.
- **Listing gallery carousel** (`ListingGallery` in `ListingDetail.tsx`): main 4:3 photo with circular previous/next arrow buttons overlaid at the sides (only when there are 2+ photos), a "Photo N of M" counter, and thumbnails below. Auto-advances every 4.5s while idle and loops; pauses on pointer hover, keyboard focus inside the carousel, hidden tab, and `prefers-reduced-motion`. Any manual arrow or thumbnail click resets the idle timer. 7 photos keep the thumbnail strip horizontally scrollable, not the page.
- **Deadline flags:** `deadlineFlag` in `src/lib/time.ts` for sentences (`Last call · ends in 42 minutes`); `deadlineShortFlag` for tight card pills. Pending, reserved, given, and expired listings return `closed` from `getTiming`, so every deadline surface pauses automatically.
- **Summary panel action states:**
  - _Active, no claim_: primary CTA (`Ask for it` / `Make an offer` / `Offer a swap`), Save, helper sentence, quiet "Message {giver}" button that opens or creates the 1:1 thread, underlined "Copy link to this listing", and for the giver a "Manage listing" dropdown.
  - _Claim sent_: pine-soft box with a check badge, "Request sent / Offer sent / Swap idea sent", timing-specific explanation, quote of the note, and **"Open chat with {giver}"** linking to `/inbox/{threadId}`.
  - _Own listing_: status box + "Manage listing" dropdown: Mark as pending / Mark as available / Mark as given / Put back on the board. Pending keeps the listing public with the pine pill and paused clock, and asking is disabled with "Pending pickup". Given removes it from the public board and shows a giver note with "Put back on the board".
  - _Reserved / expired / signed out_: tinted status box with an icon, title, and body; signed out links to `/sign-in?next=/listing/[id]`.
- **Mobile detail bar:** fixed bottom bar on `/listing/*` below `lg`, white with a top hairline and safe-area padding, holding the same primary CTA (or sign-in link) plus the heart; for own/sent/reserved/expired states it collapses to a compact icon + status summary.
- **ClaimDialog**: Astryx `Dialog` with kind-specific title, optional offer amount (`₱` prefix) for sales, required swap item for swaps, required note (`TextArea`, 400 max, live counter), timing notes, and a full-width submit. Submitting creates the claim and the matching thread, then the page shows the sent note with a link into the chat.
- **My listings rows**: grouped by status, each with status pill, DealTag, coral deadline flag when relevant, title link, `Area, City · condition`, a quiet view and click count line, request links per claim (`Open chat`, asker name, claim summary, unread "NEW" dot), and inline status actions. Empty groups show a plain one-liner.
- **Inbox**: conversation list rows show avatar, other neighbor, listing title, last message preview, relative time, and an unread pine dot / count. Thread pane: header with back button (mobile), avatar, name, area, reply-time line; a listing strip linking back to the listing (photo, title, location + status, DealTag); an opening claim card (pine-soft, what they asked for + note, only if a claim started it); bubbles (own = pine with white text, theirs = white with a hairline); composer with `TextInput` and Send, Enter sends, and a helper line "Press Enter to send. Arrange a pickup spot and settle up in person." Opening a thread marks it read for the current user; unread counts drive the header icon badge, Account sheet, and mobile tab bar.
- **Social auth**: `/sign-in` and `/sign-up` lead with white outlined Google and Facebook buttons (inline brand SVGs, `min-h-12`), an "or continue with email" divider, then the form. Each social button opens a `Dialog` labeled "Continue with Google/Facebook", marked "Mocked for this prototype", listing the demo accounts ("Continue as Maya", with city/area) and returning to a safe `next` path.
- **Sign-up fields:** name, email, city select (Baguio, La Trinidad, Itogon, Tuba), password. Area/barangay was removed from sign-up and is collected when posting. Validation is inline; typed accounts end with an honest "Accounts aren't connected yet" note plus one link to demo accounts. Social auth remains the quick way to switch demo users.
- **Posting wizard (`/post`):** four steps with a progress tab list. Photos: drop zone + file picker + sample photos, client-side canvas compression, max 7, thumbnail badge on index 0, "Make cover" on any other photo, remove control. Details: title (80 max), description (600 max), category, condition (New / Like new / Good / Fair / Needs repair), deal type (Free / For sale with ₱ price / Swap with swap-for), optional tags (up to 8: 18 suggestions plus an **Add your own tag** input, max 20 characters, Enter or button to add, case-insensitive duplicate check, tap selected to remove). Pickup: city, free-text area/barangay with datalist suggestions, pickup note, optional deadline (none / 1 day / 3 days / 1 week / custom datetime). Review: listing preview plus pickup/deadline summary, then Post listing saves to localStorage (`greenlist:mock:v5`) and routes to the new detail page.
- **Tags and conditions:** listing tags are optional `tags?: string[]`, trimmed, de-duplicated case-insensitively, and capped at 8 tags of 20 characters; seed listings carry 2–3 tags and detail shows them as quiet outlined chips. The tag picker shows 18 suggestions (Furniture, Electronics, Home & kitchen, Books & media, Clothing, Outdoors, Hobbies, Repairable, Vintage, Kids, Moving, Bundle, Lighting, Decor, Kitchen, Tools, Plants, Sports) and custom tags join the same chip row. Posting conditions are standardized; seed free-text condition notes stay readable on cards and detail.
- **Skeletons:** `.gl-skeleton` is a shimmering tinted block (`@keyframes gl-shimmer`, static under reduced motion). Each view shows matching skeleton blocks while the store hydrates (`ready=false`); route-level `loading.tsx` files cover Browse, listing detail, Inbox, Saved, My listings, Post, and auth so slow navigations keep the page shape instead of flashing blank. Browse skeleton includes a sidebar block and a 4-column card grid on desktop; detail skeleton mirrors gallery + summary panel.
- **Landing visuals** (`LandingView.tsx`, `BackdropShapes.tsx`): `BackdropShapes` renders 2–3 big, softly tilted rounded squares/outlines per band (`hero`, `steps`, `preview`, `contribute`): inline SVG, `aria-hidden`, clipped by the section, static, low opacity (lime / white / pine / pine-soft), always behind content; no contour or ripple patterns remain. The hero photo `/photos/hero-freecycle.jpg` is a placeholder collage from Reddit that must be replaced or credited before launch. The preview screenshots `/preview/board-desktop.webp` and `/preview/listing-mobile.webp` are real captures of `/browse` (1440×900) and `/listing/emerald-sofa` (390×844); the preview section has no visible heading (an `sr-only` `h2` only) and a small caption. `GitHubMark.tsx` holds the GitHub mark (Simple Icons path) because Lucide no longer ships brand icons.
- **Contribute section** (`ContributeSection.tsx`): the single pine-deep section for everything visitors can do, with a quick link row (Share an idea · Report a bug · Make a donation · Contribute on GitHub) and four sub-sections (`#share-an-idea`, `#report-a-bug`, `#make-a-donation`, `#github`). Intro says the project is new and built by a really small team. **Share an idea** holds a `FeedbackBoard` (form or sign-in gate on the left, list on the right) and opens with a lime icon tile. **Report a bug** is one compact card: lime icon tile, short copy, and a white **Report a bug** button to `/report-bug` (no form or list on the landing page), with a quiet link to `/security` below. **Make a donation** is a compact band: one short sentence, the three brand icon tiles (Buy Me a Coffee `bmc.svg` on an ink tile, GCash `gcash.svg`, GoTyme wordmark `gotyme.svg` on white tiles), a **Donation details** button to `/donate`, and a small "Sample details for now" line; full cards live on `/donate`. The GitHub block is a single card linking to `SUPPORT_CONFIG.githubUrl` (also in the footer).
- **Feedback boards** (`FeedbackBoard.tsx`): ideas (landing) and bug reports (`/report-bug`) share one `localStorage` list (`greenlist:feedback:v1`, max 40 combined, text ≤240, shape `{ id, kind, text, authorId, authorName, anonymous, createdAt, likedBy[] }`) through a tiny module store (`useSyncExternalStore`) so editing one board never overwrites the other; starts empty and is never seeded. Signed out: sign-in prompt with links to `/sign-in` and `/sign-up` carrying the board's return path (`next=%2F%23share-an-idea` on the landing page, `next=%2Freport-bug` on the bug page). Sidebar gate: signed-in visitors type up to 240 characters and either post as themselves or tick **Post anonymously** (explained as showing as "Anonymous neighbor"). Posting saves locally, and no email/mailto is opened or shown. Collapsed: the top 4 items, then a **See N more** button when there are extras. Expanded: one scrollable region (`max-h-[min(440px,60vh)]`, keyboard focusable) holds all items from the top with no fixed cards above it, plus **Show fewer** to collapse and reset. More items load in pages of 4 with a short 300ms client-side loading state (a real fetch can replace it later): an `IntersectionObserver` on the bottom **Load more** button triggers the next page, with a spinner and "Loading more..." status while waiting, and a plain "That's everything for now." line at the end. A newly posted item that ranks past 4 expands the panel, loads enough pages to include it, and scrolls it into view. Lists sort by like count then newest. Each card footer is a two-column grid: author, time, and any "You" badge on the left, actions fixed in the bottom-right column, with delete just left of Like on own posts. The compact **Like** pill (thumbs up + label + plain count, roughly `78px` wide and `44px` tall) toggles one like per demo user (`likedBy` holds user ids) with `aria-pressed`, and signed-out likes route to sign-in. Copy says plainly that posts and likes stay in this browser until a real backend exists. The bug page adds an **Open an issue** link to `SUPPORT_CONFIG.githubUrl/issues` and a pointer to `/security`.
- **Donate page** (`DonateView.tsx`): pine-deep header (`BackdropShapes`, back link to `/#contribute`, `.gl-mark` on "donation") over three white cards with brand icons from `public/brand/`. Each card shows a "Sample" pill while its `SUPPORT_CONFIG` entry has `isPlaceholder: true`; Buy Me a Coffee shows "Link goes here soon" until a real URL is set, GCash and GoTyme show the name/number with a 44px+ copy-number button ("Copied" feedback + `sr-only` live region). A placeholder note and a "Not able to donate?" row (Share an idea, Report a bug, GitHub) close the page.
- **Not found / empty states:** centered `.gl-panel` with a circled icon, short headline with one marker-swept word, plain explanation, and a primary button back to the board.

## Do's and Don'ts

**Do**

- Keep pine as the frame, white as the paper, lime as the one action color, and coral exclusively for deadlines.
- Keep landing copy honest about the stage: the first-person story, local-only ideas/bug reports and likes, optional support, and sample payment details until real ones are configured. The physical shared shelf belongs in the "Why it started?" story only. Keep the rest of the landing in board/listing language.
- Keep the tilted backdrop shapes mild, static, `aria-hidden`, and behind text; never animate them or let them lower text contrast.
- Put an explicit `text-white` on headings inside pine sections; rely on `text-ink` on lime and coral.
- Use `DealTag` for every price/free/swap label and `formatPeso` for every amount; keep listing facts in the same order everywhere (photo, tag, title, `Area, City · condition`).
- Keep secondary text at `text-ink-soft` full strength; check new color pairings against white and paper for 4.5:1.
- Keep the 11px text floor (`text-[12px]+` for anything that must be legible), `size="lg"` on Astryx inputs, and ≥44px touch targets on mobile. The `@media (max-width: 1023px)` rule in `globals.css` lifts Astryx buttons and fields to 44px.
- Put visible labels or `aria-label`s on icon-only controls, `aria-pressed` on toggles, and tooltips (`title`) on the icon nav.
- Let copy explain deadlines calmly and precisely, including the 24-hour grace day, the fact that asking does not lock an item in, and that pending pauses the clock.
- Honor `prefers-reduced-motion`; keep motion to lifts, fades, and color shifts.

**Don't**

- Don't use lime as text or an icon on white/paper; don't put dark ink text on pine; don't use coral for errors or promotions.
- Don't add uppercase tracked kicker lines, pill-shaped hero eyebrows, or eyebrow chips above headings.
- Don't add radial glow/gradient spotlights behind heroes or sections, or blur-heavy glass surfaces besides the tab bar backdrop.
- Don't nest bordered cards inside the summary panel, dialogs, or thread bubbles; use flat `.gl-soft` tints, hairlines, or plain text.
- Don't use `text-xs` for anything that must be legible (Astryx maps it to 10px); use explicit `text-[12px]` or larger.
- Don't add leaf/globe/recycle imagery or corporate "save the planet" guilt copy. No fake scarcity, countdown timers, or "Hurry!" language. No "SOON" labels in this mockup.
- Don't put live listing cards back on the landing page (the real-screenshot preview is the only listing-like visual); don't add carousels to listing cards or Browse.
- Don't invent fake ideas, bug reports, testimonials, supporter counts, or donation totals; board counts are only the real number saved in this browser, and both boards start empty. Don't add email/mailto steps to posting; the boards are self-contained.
- Don't use em dashes anywhere in the copy. Use a period, comma, colon, or parentheses instead.
- Don't put headings over the screenshot preview; it is framed by a small caption and two links only.
- Don't override Astryx component internals with raw CSS; change the theme or use component props (the mobile 44px target rule and the `.astryx-app-shell-header` z-index lift are the documented exceptions).
- Don't wrap `useSearchParams` outside `<Suspense>`; `/browse`, `/sign-in`, and `/sign-up` rely on it for `next`/filter params.
- Don't add manual `useMemo` around URL-derived filters in `BrowseView`; React Compiler memoizes it and the lint rule `react-hooks/preserve-manual-memoization` trips.

**Reviewed detector findings (intentional or upstream):**

- Impeccable's only remaining hit on every route (desktop and mobile) is `hover-layout-shift` on Astryx `AppShell`'s built-in "Skip to content" link, which expands from visually hidden to fixed on focus and does not reflow the page.
- On the landing page, `line-length` findings were fixed by capping the story column at `560px` and the Contribute intro and donation paragraphs at `60ch`; the feedback textarea placeholder contrast advisory was fixed by using `placeholder:text-ink-soft` at full strength. A `nested-cards` finding on the "Post anonymously" box was fixed by tinting it with `bg-pine-soft` instead of a bordered white card.
- Thread-page hits (`body-text-viewport-edge`, `tiny-text`) were fixed by widening the composer gutter and raising the helper line to `12px`.
- Earlier hits were resolved: radial hero bands removed, the hero eyebrow pill dropped, hero `h1` given explicit white, Browse cards demoted to `h2` under the page `h1`, and mobile tabs/targets lifted to 44px.
- The Astryx base theme renders `h1`–`h3` in ink even inside light-on-dark sections; this is worked around with `text-white` per heading rather than by overriding Astryx internals.
