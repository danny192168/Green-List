---
name: GreenList
description: Neighborhood noticeboard × well-made thrift-store catalog, drawn as highlighter classifieds on cool newsprint.
colors:
  paper: "#EFF0E7"
  paper-soft: "#F7F7F0"
  paper-deep: "#E1E4D6"
  card: "#FBFBF5"
  ink: "#17201B"
  ink-soft: "#4D5A52"
  rule: "#C8CCBE"
  rule-strong: "#9BA497"
  marker: "#C9F16D"
  marker-bright: "#D7FA78"
  coral: "#FF8A70"
  coral-soft: "#FFE2DA"
  coral-ink: "#5A1D13"
  accent-focus: "#255C3E"
typography:
  display:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "4.65rem"
    fontWeight: 900
    lineHeight: "0.94"
    letterSpacing: "-0.04em"
  heading:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 900
    lineHeight: "1"
    letterSpacing: "-0.035em"
  card-title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.12rem"
    fontWeight: 800
    lineHeight: "1.16"
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Public Sans, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "1.6"
    letterSpacing: "0em"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "11px"
    fontWeight: 800
    lineHeight: "1"
    letterSpacing: "0.08em"
rounded:
  tag: "6px"
  control: "10px"
  card: "12px"
  sheet: "14px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  section: "48px"
components:
  button-primary:
    backgroundColor: "{colors.marker}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.marker-bright}"
    textColor: "{colors.ink}"
  deal-tag-free:
    backgroundColor: "{colors.marker}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "4px 8px"
  deal-tag-sale:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "4px 8px"
  listing-card:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px"
  summary-sheet:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sheet}"
    padding: "24px"
---

## Overview

GreenList looks like the classifieds pages of a local paper that someone went over with a highlighter: cool newsprint, dark ink, sharp headlines, shelf-tag labels, and fluorescent green marker swiped behind the few things you can act on. Coral marks deadlines only, like circling a closing date. The mood is plain, warm, local, and practical — a neighborhood noticeboard crossed with a carefully labeled thrift-store catalog. It should never feel like a marketplace funnel, coupon site, or eco-brand.

Two visual devices carry the identity:

- **Marker swipes** (`.gl-marker`, `.gl-marker-coral`, `.gl-underline`, `.gl-wordmark`) highlight words and the wordmark, never whole surfaces.
- **Shelf-tag deal labels** (`DealTag`) state Free, price, or Swap in the same compact, heavy type on every listing card, deadline ticket, gallery, and summary sheet.

Density is deliberate. Listing pages put the photo and the facts side by side; browse pages show the ending-soon shelf before the full board. Motion is limited to small lifts and marker fills, with reduced-motion fallbacks.

## Colors

| Token | Hex | Use |
| --- | --- | --- |
| `--gl-paper` | `#EFF0E7` | Page background, header, dotted newsprint hero (`.gl-paper`). |
| `--gl-paper-soft` | `#F7F7F0` | Filter bar, tickets, note fills, quiet inputs. |
| `--gl-paper-deep` | `#E1E4D6` | Ending-soon shelf band, image backing, muted status fills. |
| card | `#FBFBF5` | Listing cards and detail sheets. |
| `--gl-ink` | `#17201B` | All text, borders, shadows, and the primary button text. |
| `--gl-ink-soft` | `#4D5A52` | Secondary copy that must still pass AA on paper (nav, meta, helper text). Never use with opacity below full strength. |
| `--gl-rule` / `--gl-rule-strong` | `#C8CCBE` / `#9BA497` | Hairlines, dividers, dashed rules, and tag outlines. |
| `--gl-marker` | `#C9F16D` | The single strong accent: CTAs, Free tags, saved hearts, active filters, marker swipes, ring around the wordmark. |
| `--gl-marker-bright` | `#D7FA78` | Hover shift for the green primary button. |
| `--gl-coral` | `#FF8A70` | Deadlines only: ending-soon strips, urgent banners, the rotated tape on the stats slip. |
| `--gl-coral-soft` | `#FFE2DA` | Soft urgent note fill. |
| `--gl-coral-ink` | `#5A1D13` | Coral-family text where ink would be wrong. |
| accent-focus | `#255C3E` | Focus outlines and the accent text/icon role. |

Rules:

- **Ink on green and ink on coral — never white on either.** Both highlighters are light; text on top is always `--gl-ink` or `#5A1D13`.
- **Green means "do this / yours / free". Coral means "time is running out".** Do not use coral for errors, sales, or decoration.
- **No opacity on body text.** Helper copy uses `text-ink-soft` at full strength. Avoid `text-ink/85`, `text-ink-soft/75`, and similar modifiers on text.
- Dark mode is intentionally not implemented; the app is a single printed world with `data-theme="light"` forced.

## Typography

- **Display and headings:** Archivo (`--font-family-heading`), weights 800–900, tight negative tracking. The hero is `.gl-display` (900, −0.04em, 0.94 line-height) at `2.7rem` mobile up to `5.2rem` desktop. Section headings sit at `1.9rem`–`2.25rem`; card titles at `1.12rem`/800; detail title at `2rem`–`2.25rem`.
- **Body and UI:** Public Sans. Body copy sits at `15px`–`17px` with relaxed leading (`1.55`–`1.62`). Helper text and meta sit at `12.5px`–`13.5px`.
- **Labels:** Archivo 700–800, usually sentence case or uppercase with `0.08em`–`0.14em` tracking. Use them for tags, table labels (`Pickup`, `Condition`), tape, and counts — not as kickers floating above headings.
- **Size floor:** No text below `11px`. Functional and body text uses explicit pixel sizes (not `text-xs`, which Astryx remaps to 10px). Clock strips and giver·area rows are at least `12.5px`; detail labels `11px`; card footers `11px`.
- **Measure:** Long paragraphs are capped around `58ch`–`62ch` (listing description, giver bio, intro copy) so lines stay under ~80 characters. `text-wrap: balance` applies to headings and `text-wrap: pretty` to paragraphs.
- **Copy rhythm:** Plain, warm, local sentences. Avoid all-caps tracked kicker lines above headings; let the headline and marker swipe do the work.

## Layout

- **Canvas:** max content width `1360px`, centered. Gutters `16px` (mobile), `24px` (sm), `32px` (lg).
- **Breakpoints:** Tailwind defaults in use at `640px` (sm), `768px` (md/tablet), `1024px` (lg), `1280px` (xl). Desktop (`1280–1440px`) is the primary review canvas; every screen is checked at 390px, 768px, and 1440px with no horizontal page overflow.
- **Header:** sticky `64px` (mobile/tablet) or `72px` (desktop) paper bar with `1.5px` ink bottom border. Wordmark left, location at `xl`, desktop nav at `lg`, demo-user switcher, primary Post button. Below `lg`, a compact scrollable nav row shows Browse, Saved (count), My listings (soon), Inbox (soon); it fits at 390px without scrolling.
- **Browse order:** masthead (`.gl-paper`) → Ending soon shelf (`--gl-paper-deep` band) → board section with filter bar → responsive grid. Grid steps: 1 column `<640px`, 2 at `sm`, 3 at `lg`, 4 at `xl`.
- **Detail page:** `lg` grid `minmax(0, 1fr) minmax(440px, 540px)`; gallery left, summary sheet right (sticky at `top: 100px`), practical details under the gallery. On smaller screens the sheet follows the gallery in one column.
- **Spacing rhythm:** sections use `32px`–`56px` vertical padding (`lg` `44px`–`56px`). Cards use `16px` padding, sheets `20px` → `24px`. Stack gaps are `8px`, `12px`, `16px`, `20px`, `24px`.

## Elevation & Depth

Depth is drawn, not simulated. There are no soft drop shadows and no blurred surfaces except the header’s paper backdrop.

- **Cards:** `1.5px` ink border, `2px 2px 0 0 #17201B` hard shadow. Hover lifts to `4px 4px 0 0` with a `translate(-2px, -2px)`; disabled under reduced motion.
- **Sheets (hero stats slip, gallery figure, summary sheet, empty states):** `1.5px` ink border, `5px 5px 0 0 #17201B` hard shadow.
- **Deadline tickets:** flat `2px 2px 0 0` shadow, hover lifts to `4px 4px 0 0` with `-translate-y-0.5`.
- **Deal tags / small stamps:** `1.5px 1.5px 0 0` ink shadow.
- **Buttons (Astryx primary):** `1.5px` ink border with `2px 2px 0 0` hard shadow.
- **No z-index stacking of decorative cards inside cards.** Notes inside the summary sheet use flat tint or hairlines, not bordered boxes.

## Shapes

- **Radii:** tags `6px`; saved hearts `8px`; buttons, inputs, menus, and notes `10px`; cards and tickets `12px`; sheets `14px`; stat badges and avatars are pills/circles.
- **Borders:** ink borders are `1.5px` on cards, sheets, tags, filter bar, buttons, and banners. Dividers inside cards are `1px` at 15%–25% ink; dashed rules use `border-dashed border-rule-strong` or `.gl-rule-dashed`.
- **Marker swipes:** uneven green or coral gradient slabs behind single words or short phrases, with slight negative inline margin and `box-decoration-break: clone` on multi-line spans. The rotated wordmark slab uses `-1.4deg`.
- **Tape and slips:** the “Today on the board” label is rotated `-2deg`; the stats slip rotates `-1.1deg` at `lg`.

## Components

- **Astryx theme** (`src/themes/greenlist/greenlistTheme.ts`) extends `theme-neutral`, sets Public Sans/Archivo, maps semantic tokens to the paper/ink palette, and rounds buttons/inputs to `10px`. Theme tokens are the source of truth; Tailwind utilities read them through `@theme inline` (`bg-paper`, `text-ink-soft`, `bg-marker`, `bg-coral`, `border-rule-strong`, …).
- **Astryx components in use:** `AppShell` (header shell), `Theme`, `Button`, `Dialog`/`DialogHeader`, `TextInput`, `TextArea`, `DropdownMenu`, `Avatar`.
- **DealTag** (`src/components/DealTag.tsx`): the shelf-tag label. Free = green slab with ink text; For sale = ink slab with paper text (`$95`); Swap = paper slab with ink text and opposing arrows. Sizes `sm` (tickets), `md` (cards), `lg` (gallery + sheet). Always carries a `1.5px` ink border; the gallery and card tags add the small hard shadow.
- **SaveButton**: square `44px` on mobile, `36px` at `sm+`, white/paper at rest, marker green when saved; heart outline at rest, filled ink when saved; `aria-pressed`.
- **ListingCard**: paper card with 4:3 photo, DealTag top-left, SaveButton top-right, optional coral clock strip below the photo, title as a full-card stretched link, `Area · condition`, footer with avatar + short name and deadline/category note. `headingLevel` prop: `h3` on the board (under section `h2`), `h2` on Saved (under the page `h1`).
- **DeadlineTicket** (EndingSoonShelf): horizontal ticket, `88px`/`96px` photo with a `sm` DealTag, title, giver · area, and a full-width coral clock strip with clock icon and flag text. Entries exist only while a deadline is within 24 hours (or a grace day is running).
- **Clock strip:** coral background, ink text, `Clock3` icon, `12.5px` Archivo bold. Text comes from `deadlineFlag` (`Last call · ends in 42 minutes`, `Ending soon · ends in 5 hours`, `Extra day added · ends in 21 hours`).
- **Deadline banners (detail):** coral banner with clock badge, bold flag line + calm sentence explaining what happens at the deadline; scheduled listings get a quiet paper strip with `CalendarClock`. Never use countdown timers, flashing, or urgency pressure copy.
- **Summary sheet action states:**
  - _Active, no claim_: primary CTA (`Ask for it` / `Make an offer` / `Offer a swap`) + Save, helper sentence, underlined “Copy link to this listing” (switches to “Link copied”).
  - _Claim sent_: green check badge, “Request sent / Offer sent / Swap idea sent”, timing-specific explanation, flat quote block with hairline divider, “Sent … ago”. No tinted box.
  - _Own listing / reserved / expired_: flat tinted status note (`bg-marker/60`, `bg-coral-soft`, or `bg-paper-deep/70`) with an icon, title, and body — no inner border. Giver of an expired listing sees “No one claimed this one”; visitors see “This one’s time ran out”.
- **ClaimDialog**: Astryx `Dialog` with kind-specific title, optional offer amount (`TextInput`, `$` prefix) for sales, required swap item for swaps, required note (`TextArea`, 400 max, live counter), two dashed info notes (how it works + timing), and a full-width primary submit. Validation messages use Astryx field errors; dialog width 480–520px on desktop, near-full-width on mobile.
- **Header controls:** demo-user switcher is a bordered paper trigger with Avatar, two-line label (“Demo as” + short name), chevron; opens an Astryx `DropdownMenu` listing the three demo users with area and a divider before “Reset demo data”. “Post something” opens an info `Dialog` explaining posting is the next slice.
- **Not found / empty states:** centered `.gl-sheet` with a circled icon, short headline with one marker-swept word (or coral/green badge), plain explanation, primary button back to the board.

## Do's and Don'ts

**Do**

- Use ink on marker and coral; keep one strong green accent and reserve coral for deadlines.
- Use `DealTag` for every price/free/swap label; keep listing facts in the same order everywhere (photo, tag, title, area · condition, giver, timing).
- Keep secondary text at `text-ink-soft` full strength; check every new color pairing against paper `#EFF0E7` and card `#FBFBF5` for 4.5:1.
- Keep the 11px text floor and 44px mobile touch targets; put visible labels or `aria-label`s on icon-only controls and `aria-pressed` on toggles.
- Let copy explain deadlines calmly and precisely, including the 24-hour grace day and the fact that asking does not lock an item in.
- Keep animations to hard-shadow lifts, marker swipes, and color shifts; honor `prefers-reduced-motion`.

**Don't**

- Don’t add uppercase tracked kicker lines above headings, pill-shaped hero eyebrows, or eyebrow chips. Headlines stand on their own with marker swipes.
- Don’t put white text on green, coral, or ink buttons; don’t use `text-ink/xx` or `text-ink-soft/xx` for body copy.
- Don’t nest bordered/rounded cards inside the summary sheet or dialogs; use flat tints, hairlines, or plain text.
- Don’t use `text-xs` for anything that must be legible (Astryx maps it to 10px); use explicit `text-[12px]` or larger.
- Don’t add leaf/globe/recycle imagery, gradients, soft shadows, or corporate “save the planet” guilt copy. No fake scarcity, countdown timers, or “Hurry!” language.
- Don’t use large blurred or colored shadows; the only hard offset shadows are the ink ones above.
- Don’t override Astryx component internals with raw CSS; change the theme (`src/themes/greenlist/greenlistTheme.ts`) or use component props.

**Reviewed detector findings (intentional or upstream):** hard `5px 5px` offset shadows are the chosen print aesthetic (advisory). The Astryx `AppShell` skip-to-content link intentionally expands from visually hidden to `position: fixed` on focus; it does not reflow the page. When a dialog is open, the footer behind the inert overlay reads low-contrast in automated scans, which is expected behind the scrim.
