// /llms.txt: a plain-text summary of the business for AI assistants
// (ChatGPT, Gemini, Perplexity and Google's AI answers). Built from the same
// sources as the pages (lib/pricing.ts, lib/realReviews.ts, lib/siteConstants.ts)
// so prices, review count and cities can never drift from the site.
// Facts follow CONTEXT.md: insured and bonded (never licensed), same team,
// 48-hour satisfaction guarantee, no deposit, windows are sills and inside glass.
// No offer codes or end dates here: offers expire, AI caches don't.
import {
  DEEP_CLEANING_TIERS,
  MOVE_OUT_TIERS,
  STANDARD_CLEANING_TIERS,
  DEEP_FROM,
  MOVE_OUT_FROM,
  STANDARD_FROM,
  FREQUENCY_DISCOUNTS,
  formatPrice,
  tierLabel,
} from "@/lib/pricing";
import { REVIEW_COUNT, REVIEW_RATING } from "@/lib/realReviews";
import { SERVICE_CITIES } from "@/lib/siteConstants";

export const dynamic = "force-static";

const SITE = "https://www.dsmcleaningsolutions.com";
const pct = (n: number) => `${Math.round(n * 100)}%`;
const tiers = (list: typeof DEEP_CLEANING_TIERS) =>
  list.map((t) => `  - ${tierLabel(t)}: ${formatPrice(t.price)}`).join("\n");

export function GET() {
  const body = `# DSM Cleaning Solutions

> Family-owned residential cleaning company in Romeoville, Illinois (60446), locally owned since 2020. Deep cleaning, move-in and move-out cleaning, and recurring house cleaning (maid service) in Romeoville and the southwest and west Chicago suburbs. Rated ${REVIEW_RATING} from ${REVIEW_COUNT} Google reviews. Insured and bonded. Book online with an exact price, no deposit.

## Contact and booking
- Phone or text: (815) 246-2113
- Book online: ${SITE}/book
- Hours: 7am to 9pm, 7 days a week
- Service area: ${SERVICE_CITIES.join(", ")} (all Illinois)

## Services and starting prices
Prices are by home size and match the online booking form. Payment is due on the day of cleaning.

### Deep cleaning, from ${DEEP_FROM}
For homes that haven't had a professional clean in a while. Everything in a standard clean, plus baseboards, doors and door frames, grout scrubbing, vacuuming under and behind furniture, inside window glass, light fixtures, and degreasing the stovetop, hood vent and burners. Includes the refrigerator exterior; inside the fridge and inside the oven are add-ons.
${tiers(DEEP_CLEANING_TIERS)}
Details: ${SITE}/deep-cleaning

### Move-in and move-out cleaning, from ${MOVE_OUT_FROM}
For renters, buyers, sellers and landlords. Includes inside the refrigerator, inside the oven, inside cabinets and inside the dishwasher. Clients don't need to be home; a lockbox or code works.
${tiers(MOVE_OUT_TIERS)}
Details: ${SITE}/move-out-cleaning

### Recurring house cleaning (maid service), from ${STANDARD_FROM} before discount
The same team every visit. No contracts and no fees to skip, cancel or reschedule. The rate is locked for 12 months. Weekly saves ${pct(FREQUENCY_DISCOUNTS.weekly)}, every two weeks saves ${pct(FREQUENCY_DISCOUNTS.biweekly)}, monthly saves ${pct(FREQUENCY_DISCOUNTS.monthly)}. A deep clean first is not required.
Standard clean prices before the recurring discount:
${tiers(STANDARD_CLEANING_TIERS)}
Details: ${SITE}/recurring-cleaning

## Good to know
- 48-hour satisfaction guarantee.
- No deposit to book. Pay on the day by cash, check or card.
- The team brings all supplies. Eco-friendly products are available as an add-on.
- Windows means window sills and inside glass. We don't clean window tracks or outside windows.
- Cleaners are background-checked and trained.
- Full price list and add-ons: ${SITE}/pricing
- What's included room by room: ${SITE}/our-cleaning-process
- Reviews: ${SITE}/reviews
- Gift cards: ${SITE}/gift-cards
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
