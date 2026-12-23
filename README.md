# Members Only Hair Studio

Website for Members Only Hair Studio, Midtown Reno. Next.js (App Router), TypeScript, Tailwind CSS and Motion.
Booking stays on SQUIRE: this site guides people there and never takes an appointment or a payment itself.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, also checks types
```

Needs Node 20.9 or newer.

## Deploy on Vercel

1. In Vercel, choose **Add New > Project** and import this repository. The defaults are correct.
2. Add the environment variables below when you have them. The site works without them.
3. When the real domain is connected, set `NEXT_PUBLIC_SITE_URL` and redeploy, so SEO tags and the barbers' QR codes use it. **Do this before printing any QR code.**

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address, e.g. `https://www.membersonlyhairstudio.com`. Empty: uses the Vercel address. |
| `RESEND_API_KEY` | Sends the contact form through [Resend](https://resend.com). |
| `CONTACT_FROM_EMAIL` | Sender on a domain verified in Resend. |
| `CONTACT_TO_EMAIL` | Where messages arrive. Empty: the studio email. |

Until Resend is set up, the contact form says the message was not sent and gives the phone and email instead.

## Edit the content

Everything lives in `data/`. Page layouts don't need touching.

| File | Contents |
| --- | --- |
| `business.ts` | Address, phone, hours, SQUIRE links, Google and SQUIRE ratings, footer credit |
| `artists.ts` | One record per barber: name, portrait, bio, Instagram, booking link, rating, prices, portfolio |
| `services.ts` | Studio menu, prices, durations, categories |
| `reviews.ts` | Client reviews and which artist each one names |
| `gallery.ts` | Photos and reels |
| `announcements.ts` | Midtown announcement: `coming-soon`, `opening-soon` or `now-open` |
| `policies.ts` | Cancellation policy |
| `socials.ts` | Instagram, Google, Yelp, SQUIRE |

**Hide a barber:** set `active: false`.
**Add a barber's haircuts:** put the photos in `public/gallery`, add them to `gallery.ts`, then list their ids in that barber's `portfolio`. The "Selected work" section appears by itself.
**Add a barber's booking link:** set `bookingUrl`. While it is `null`, buttons open the studio's SQUIRE page and say so.
**Add a hair design photo:** give it the category `designs` in `gallery.ts` and the filter appears.
**Add a new barber's link preview:** put a 1200x630 image at `public/og/<slug>.jpg`.

## Confirm with the owner before launch

- [ ] **Announcement** is set to `now-open`. Confirm the Midtown space is open and 973 S. Center Street, Suite 115 is the active address.
- [ ] **Cancellation policy** is proposed wording; the original contradicted itself. Set `ownerApproved: true` in `policies.ts` once agreed. Until then the page is hidden from search engines.
- [ ] **Tony:** the studio's site says Tony Cardenas, SQUIRE lists Tony Garcia (5.0, 20 reviews). If they are one person, follow the note in `artists.ts`.
- [ ] **Suka:** Suka Baduwaila here, Suka S. on SQUIRE, SukaCutz on Instagram. Which name should be public?
- [ ] **Christian, Jason and Diego:** individual SQUIRE links.
- [ ] **Daniel B.:** full name, portrait and Instagram. **Pablo and Tony:** Instagram.
- [ ] **Jay Santos** is credited in one of the studio's reels but is not on the roster. Is he on the team?
- [ ] **Prices and ratings** were copied in December 2026. They do not update by themselves.
- [ ] **Film rights:** the studio films (one is by Afiftynine) and the clients shown are cleared for website use.
