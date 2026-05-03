# The Crowd's Cut — Landing Page PRD

## Problem Statement
Build a high-converting landing page for a video editing service called "The Crowd's Cut". Party guests upload footage via Dropbox or WeTransfer; the team edits within 48 hours. Perfect for weddings, birthdays, anniversaries. Hero section before the fold; pricing with payment buttons. Brand logo and dark/gold luxury tone.

## User Personas
- **Couples / hosts** planning a wedding, milestone birthday, or anniversary who want a cinematic film from guest footage without hiring a full videographer.
- **Event organisers / family members** consolidating phone footage into a single keepsake.

## Core (Static) Requirements
- Hero above the fold, bold brand promise
- 3-tier pricing: £499 (Basic), £1,499 (Highlight), £2,500 (Cinematic)
- Booking buttons that link to external booking URLs (placeholders for now)
- How It Works (3 steps) explaining Dropbox/WeTransfer upload flow
- Testimonials (social proof)
- FAQ (pre-empt objections)
- Footer with large contact CTA to adrian@mrryan.co.uk
- Responsive (mobile + desktop)
- Dark charcoal + gold luxury aesthetic, serif headings (Cormorant Garamond) + sans body (Outfit)

## What's Been Implemented — 2025-12-03
- Full single-page landing at `/` with sections: Nav, Hero, How It Works, Pricing, Testimonials, FAQ, Footer.
- Nav: fixed glass nav, smooth scroll-to anchors, mobile drawer.
- Hero: full-bleed wedding sparkler image, vignette, serif H1, gold italic accent, dual CTAs, trust-strip.
- How It Works: 3 step cards with lucide icons and outlined serif step numbers, upload info strip with mailto link.
- Pricing: 3 vertical cards, middle tier featured with "Most Booked" badge + gold shimmer, explicit Format (Horizontal/Vertical) and Length rows, feature checklist, per-tier booking anchor buttons (hrefs #book-basic / #book-highlight / #book-cinematic as placeholders).
- Testimonials: 3 cards with serif italic quotes and 5-star rows.
- FAQ: shadcn Accordion, 6 questions answering upload flow, turnaround, file size, horizontal vs vertical, working with pros, revisions.
- Footer: massive "Your film starts with an email" CTA, big gold mailto, dual sub-CTAs, legal row.
- All interactive elements have `data-testid` attributes; IntersectionObserver-driven reveal-on-scroll animations.
- Fonts (Cormorant Garamond + Outfit) loaded from Google Fonts; brand logo, favicon, and OG meta set.

## Backend
- Not required for this landing page. FastAPI template left untouched (only hello-world `/api/` and status routes).

## Testing
- `testing_agent_v3` iteration 1: 14/14 feature checks PASS on desktop 1920x1080 and mobile 375x800, 0 console errors.

## Prioritised Backlog
### P0 (before launch)
- Replace placeholder booking hrefs (`#book-basic`, `#book-highlight`, `#book-cinematic`) with real booking/checkout URLs (Stripe Payment Link, Calendly, or custom booking page).
- Add real event photography (replace single Unsplash hero if the client has own footage/stills).

### P1
- Stripe Checkout integration for direct card payment (optional — currently external booking URLs).
- Lead capture form (email + event date + package) → store in MongoDB, email notification via Resend.
- Sample film embed (Vimeo/YouTube) in hero or a dedicated "Reel" section to boost conversion.
- Schema.org `Service` + `Product` + `FAQ` structured data for SEO rich results.

### P2
- Blog / Stories page with case studies per wedding/event.
- Gift-voucher purchase flow.
- Multi-currency pricing (USD/EUR) for international leads.
- A/B test the featured tier (£1,499 vs £2,500) and primary hero CTA copy.

## Next Action Items
1. Decide booking/checkout approach (external URL vs Stripe) and swap placeholder hrefs.
2. Provide 3–5 real client stills/testimonial photos to replace stock imagery where desired.
3. Embed a sample film reel to lift conversion.
