# Lash Tech Booking Template

A reusable single-page booking site for lash artists, built with plain HTML, CSS, and JavaScript. Designed to be duplicated and customized per client for cold outreach on Instagram.

## Running locally

No build step required. Open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Files

- `index.html` — page markup, all placeholder text in `[Brackets]`
- `styles.css` — styling, brand palette lives in the `:root` block at the top
- `script.js` — booking embed, nav toggle, scroll reveal, count-up stats

## Per-client checklist (what to change before pitching a real lash artist)

1. **Copy the whole folder** to a new one named after the studio, e.g. `glazed-lashes-katy/`.
2. **Cal.com booking link** — `script.js` line 4 (`CAL_LINK`). Create a free Cal.com account under the artist's info (or your own until they take it over), set up an event type for appointments, and drop the `username/event-slug` in.
3. **Find-and-replace placeholders** in `index.html`:
   - `[Lash Studio]`, `[Lash Artist]`, `[City, ST]`, `[Address / suite]`, `[Phone Number]`, `[@studio_handle]`
   - Real service list + pricing in the Services and Pricing sections (currently placeholder rates — say so if left in for a demo)
   - Real testimonials/reviews if you have permission to quote them; otherwise keep generic or pull from public Google reviews
4. **Gallery photos** — swap the 8 `.gallery-item` placeholder divs for real `<img>` tags using the artist's actual sets (pull from their Instagram with permission, or ask them for photos once they're interested).
5. **Brand colors** — `styles.css` `:root` block. The default palette (champagne gold + blush) is neutral enough to reuse as-is, or swap `--gold` / `--blush` to match the studio's actual branding/logo.
6. **Stats in the hero** (rating, sets applied, years experience) — pull real numbers from their Instagram/Google profile so the demo feels personalized, not generic.
7. Leave the `.demo-badge` and footer "Website concept by..." line in place while this is an unsolicited demo you're using to pitch — remove both once a client actually buys and it goes live as their real site.
8. **Deposit amount** — the site shows `$25` in two places: the policy card (`index.html`, `.policy-featured` block) and the line above the calendar (`.deposit-line`). Find-and-replace `$25` and `25` with the real amount once you set it up in Cal.com (step below).
9. **Fill Club membership price** — the `.membership-panel-amount` block shows `$89/month` as a placeholder. Adjust to whatever the artist wants to charge; the pitch works at most price points since it's still cheaper than paying per fill.

## Setting up the actual deposit (Cal.com + Stripe)

The page shows a deposit is required — actually collecting it happens on Cal.com's side, not in this code:

1. In the Cal.com dashboard, go to **Apps** and connect **Stripe** (the artist needs their own Stripe account, or use yours temporarily while pitching a demo — just be clear about handoff later).
2. Open the event type used for this site (the one in `CAL_LINK`), find the payments/requires-confirmation setting, and turn on **require payment at booking**. Set it to a fixed amount (e.g. $25) rather than the full service price.
3. Cal.com also has a **no-show fee** option (hold a card without charging unless the client cancels late or doesn't show) — worth considering as an alternative to an upfront deposit if a client feels a deposit is too much friction.
4. Exact menu labels shift as Cal.com updates its UI — if a step above doesn't match what you see, search Cal.com's own docs for "requiring payment" or "no-show fee" rather than guessing.

For the Fill Club membership itself, Cal.com doesn't natively handle recurring subscription billing — that needs a separate tool (Stripe Billing, a simple recurring-payment link, or whatever booking software the artist already uses for subscriptions). The membership section on this site is the sales pitch; the actual recurring charge needs its own setup once a client wants it live.

## Why this structure

This mirrors the nail-tech and mobile-detailing demo sites in this repo: build a fully working, personalized demo (real business name, real Instagram stats, working booking calendar) *before* reaching out, so the Instagram DM/comment is "I built this for you, want it?" instead of a cold pitch for something that doesn't exist yet.

## Niche-specific notes

Lash techs were picked specifically because of the **Fill Club membership section** — this is the actual upsell built into the niche, not an afterthought:

- Lashes need a fill every 2–3 weeks, so almost every client is a repeat client by default. A flat monthly membership (the same model chains like European Wax Center use for waxing) converts that repeat need into predictable recurring revenue for the artist, instead of them re-selling the same client every few weeks.
- When pitching, lead with the membership section specifically — it's the thing a DM-based booking setup structurally can't do (no way to sell or manage a subscription over Instagram), so it's a clean reason for them to want their own site beyond just "looks nicer."
- The base site (booking + deposit) is the same pitch as the nail-tech template. The Fill Club is the differentiator that gives you a natural upsell conversation after they've already said yes to the base site: "want me to actually wire up the membership billing? that's a separate build."
