# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, and Astryx components. Front-end mockup only for the current phase: mock data in the browser, no Supabase or Cloudinary calls yet. Supabase (Auth, Postgres, Realtime, Edge Functions) and Cloudinary are the planned backend once the UI is approved.

## Users

Regular people with things they no longer want or use, who want to clear space at home without sending usable items to the bin. Their neighbors, who may need those things and would rather give them a second life than buy new.

## Product Purpose

GreenList is a local marketplace for unwanted household things: electronics that still mostly work, old clothes and shoes, books, retro items, discs, and anything else with some use left. A giver can list an item as Free, For sale, or Swap. The goal is to make clearing out feel easy and worthwhile, and to let someone nearby happily get something they need.

## Positioning

A local rehoming marketplace built around letting go. Every listing carries a clear deal type, real photos, and a place, and the giver may give it a time window. When a listing runs out with no accepted claim, GreenList gives the giver permission to let it go: relist it or mark it as discarded, privately and without shame. Items ending soon are surfaced so neighbors can act before they disappear.

## Operating Context

- Desktop web is the primary design and review surface. The site must work well on mobile browsers too. Native apps are a later consideration.
- One neighborhood or city at a time. Listings show a city and area, never an exact home address.
- English only for now.
- Payments for "For sale" items happen in person. GreenList does not process payments, hold money, or provide refunds in this phase.
- Items are handed over locally. Shipping and delivery are not part of the product.

## Capabilities and Constraints

- Accounts: demo accounts for the mockup, with a switcher so both sides of a handoff can be tested. Email and social sign-in arrive with the backend.
- Listings: photos, title, description, category, condition, city and area, pickup notes, and deal type (Free, For sale with a price, or Swap with what the giver wants).
- Timing: when posting, the giver may leave the end date off ("Until it's gone") or choose any future end date and time. There are no preset windows and no fixed minimum or maximum length.
- Live timing controls: the giver can end a listing early at any time. They can extend the end time once every 24 hours; the next available time is shown. A listing with no end date never enters the ending-soon or expiry flows.
- Deadline and grace: a deadline with an open offer or a conversation waiting on the giver's reply gets one extra 24 hours. This grace applies once. It does not roll forward.
- Expiry: once the deadline (or the grace period) passes with no accepted claim, the listing leaves public browsing and pending offers close. The giver can list it again with a fresh end time or mark it as discarded. Discard is private and stays in the giver's history.
- Ending soon: a listing gets the Ending soon treatment during its final 24 hours, or from the start if its window is shorter than 24 hours. It shows a clear label, a warm accent distinct from the brand green, an Ending soon shelf and sort option, and a detail-page notice. Under one hour left it can read "Last call". No countdown timers or pressure copy.
- Claims: an interested person sends a claim, offer, or swap proposal. Only when the giver accepts it does the listing become reserved and the timing stop.
- Messaging: one conversation per listing per interested person, with offer cards and realtime updates once the backend exists. Mockup conversations are local.
- Saved items, report, and block are part of the product. Admin review and moderation tools come with the backend.
- Not included in the first mockup phase: real authentication, image uploads, payments, shipping, ratings and reviews, push notifications, and native apps.

## Brand Commitments

- Name: **GreenList**, one word, capital G and L.
- Voice: plain, warm, local, and practical, like explaining the site to a neighbor. Use everyday words: "stuff", "clear some space", "someone nearby might need it".
- No guilt about throwing things away, no "save the planet" grandiosity, no growth-hack excitement, no fake scarcity. The tone is a helpful nudge, not a lecture.
- The brand should feel like a neighborhood noticeboard crossed with a well-made thrift-store catalog, not a generic SaaS product or an eco charity campaign. Item photos, condition, and deal type lead.
- "Free", "For sale", and "Swap" are treated as equally dignified ways to pass something on.

## Evidence on Hand

- No real listings, user accounts, testimonials, or brand assets exist yet. All people, conversations, and listings in the mockup are synthetic demo data.
- Sample listing photos are local, license-safe stock images for demonstration only and must be replaced or approved before launch.
- The giver's voice sample comes from the founder's own description of the idea.

## Product Principles

- Make clearing out feel lighter, never shameful.
- Let the giver stay in control of the clock and the item.
- Show the item and the deal plainly; no hidden costs or pressure.
- Make interest stop the deadline, not just a passing message.
- Let go when it is time: expired and discarded are clean endings, not failures.

## Accessibility & Inclusion

- Target WCAG 2.2 AA for text contrast, focus states, labels, and keyboard operation.
- Touch targets on mobile should be at least 44px.
- Never rely on color alone for ending-soon, status, or deal-type meaning; pair it with text or an icon.
- Respect reduced-motion settings for any animation.
