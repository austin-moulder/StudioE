export const META_PIXEL_ID = "1976276599649833" as const

const VIBES =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes" as const

/** 11:59 PM Chicago time on February 14, 2027 (CST, UTC−6). */
export const OFFER_ENDS_MS = Date.parse("2027-02-14T23:59:00-06:00")

export const STUDIO = {
  name: "Studio E",
  addressLine: "2657 W Division Street",
  cityLine: "Chicago, IL",
  neighborhood: "Paseo Boricua",
} as const

/** Same FastPay links as the membership page Bronze and Gold buttons. */
export const PLANS = [
  {
    id: "bronze",
    name: "Bronze",
    regular: 119,
    price: 89,
    cadence: "every 4 weeks",
    href: "https://link.fastpaydirect.com/payment-link/6a8db4c6d6768df054447dd0",
    cta: "Get Bronze & Gift 28 Days",
    featured: false,
    tagline: "Steady progress for you. A full month of Bronze for someone you love.",
    buyerGets: [
      "Your Bronze membership: 4 classes every 4 weeks",
      "Exclusive member events and happy hour socials",
      "1 guest pass every 4 weeks",
      "Billing continues on the normal 4-week cycle",
    ],
    giftGets: "One free 28-day Bronze guest membership for one person you choose.",
  },
  {
    id: "gold",
    name: "Gold",
    regular: 169,
    price: 124,
    cadence: "every 4 weeks",
    href: "https://link.fastpaydirect.com/payment-link/6a8db489f9c8c807930b9f2b",
    cta: "Get Gold & Gift 28 Days",
    featured: true,
    tagline: "More classes for you. A full month of Gold for someone you love.",
    buyerGets: [
      "Your Gold membership: 8 classes every 4 weeks",
      "Exclusive member events and happy hour socials",
      "1:1 weekly support",
      "1 guest pass every 4 weeks",
      "Billing continues on the normal 4-week cycle",
    ],
    giftGets: "One free 28-day Gold guest membership for one person you choose.",
  },
] as const

export type PlanId = (typeof PLANS)[number]["id"]

export const PHOTOS = {
  hero: {
    src: `${VIBES}/DSC05448.jpg`,
    alt: "Studio E dancers smiling and connecting on the floor",
  },
  partner: {
    src: `${VIBES}/DSC05316.jpg`,
    alt: "Close partner connection during a Studio E Latin dance class",
  },
  friends: {
    src: `${VIBES}/DSC05837.jpg`,
    alt: "Friends laughing together at a Studio E social",
  },
  community: {
    src: `${VIBES}/Wide_group.jpg`,
    alt: "The Studio E community dancing together in Humboldt Park",
  },
} as const

export const COPY = {
  headerLabel: "Buy one · Gift one",
  eyebrow: "Valentine’s at Studio E · Paseo Boricua",
  offerLine: "Buy a 28-Day Membership. Gift 28 Days of Dance.",
  headline: "Give Someone You Love 28 Days of Dance ❤️",
  subheadline:
    "Join Studio E, then gift a full month of Latin dance, confidence, community, and unforgettable nights to someone special.",
  primaryCta: "Choose Your Membership & Gift Their Month",
  stickyCta: "Choose Bronze or Gold",
  urgency:
    "Valentine’s offer ends February 14 at 11:59pm or when gift memberships sell out.",
  offerEnded: "This Valentine’s gift offer ended February 14 at 11:59pm.",
  whyHeadline: "Better than another gift that gets tossed",
  whyBody:
    "Flowers fade. Chocolate disappears. Twenty-eight days at Studio E is something you can do together — and something they can keep.",
  plansHeadline: "Choose Bronze or Gold",
  plansBody:
    "You join on the normal 4-week membership. They receive one free 28-day guest membership. That gift is for one person, lasts 28 days, and does not renew on its own.",
  recipientHeadline: "What they receive",
  howHeadline: "How it works",
  faqHeadline: "FAQ",
  finalHeadline: "Give them the month. Dance it with them.",
  finalBody:
    "Pick Bronze or Gold before February 14 at 11:59pm. We’ll have a gift certificate at the studio so the surprise lands the way you want it to.",
  redeemHeadline: "After checkout, text their name",
  redeemBody:
    "Reply to the confirmation text with the gift recipient’s name. Do this within 3 months of purchase. If you do not, the membership renews 28 days after the initial payment.",
} as const

export const WHY = [
  {
    title: "A month they can actually use",
    body: "Twenty-eight days of Latin dance at Studio E — classes, socials, and a room that already knows how to welcome someone new.",
  },
  {
    title: "Something you do together",
    body: "You keep dancing on your membership. They join you for a month. The gift is the nights, not a thing that sits on a shelf.",
  },
  {
    title: "A real next step",
    body: "When their 28 days end, they can choose Bronze, Gold, or the 28-Day Challenge. Nothing renews for them unless they decide to stay.",
  },
] as const

export const RECIPIENT = [
  "One recipient only — not a second membership for you",
  "28 days of the same plan you buy: Bronze or Gold",
  "The gifted month does not automatically renew",
  "After checkout, text their name to the confirmation message",
  "After those 28 days, they can continue with Bronze, Gold, or the 28-Day Challenge",
] as const

export const STEPS = [
  {
    title: "Buy",
    body: "Choose Bronze or Gold. Your membership bills every 4 weeks, the same way every Studio E membership does.",
  },
  {
    title: "Gift",
    body: "We keep special gift certificates at the studio for the big surprise. After checkout, text their name to the confirmation message.",
  },
  {
    title: "Dance together",
    body: "Their 28 days begin after you text their name. You keep your classes. They get a month in the room with you.",
  },
  {
    title: "Decide what’s next",
    body: "Their guest month ends on its own. If they want to stay, they can choose Bronze, Gold, or the 28-Day Challenge.",
  },
] as const

export const FAQS = [
  {
    question: "Is this two memberships?",
    answer:
      "No. You buy one membership — Bronze or Gold — and it keeps billing every 4 weeks. The person you love receives one free 28-day guest membership. That gift does not automatically renew.",
  },
  {
    question: "Who can receive the gift?",
    answer: "One recipient only. The guest month is for a single person you choose.",
  },
  {
    question: "How long does the gift last?",
    answer: "28 days. After checkout, text their name so we can start their guest month.",
  },
  {
    question: "How do I redeem the gift?",
    answer:
      "After checkout, text their name to the confirmation message. Do this within 3 months of purchase. If you do not, the membership renews 28 days after the initial payment, the same as a regular membership.",
  },
  {
    question: "How do I cancel my membership?",
    answer:
      "Cancel before the renewal charge. That is the cancellation term: the charge does not reverse after it occurs.",
  },
  {
    question: "Does their month keep billing?",
    answer:
      "No. The gifted 28 days do not automatically renew. Your membership is the one that continues on the 4-week cycle.",
  },
  {
    question: "What can they do after 28 days?",
    answer:
      "They can choose to continue with Bronze, Gold, or the 28-Day Challenge. That choice is theirs. Nothing starts for them unless they opt in.",
  },
  {
    question: "Where is Studio E?",
    answer: "2657 W Division Street, Chicago, on Paseo Boricua.",
  },
] as const

export const UTM = {
  utm_source: "valentines",
  utm_medium: "landing",
  utm_campaign: "buy_one_gift_one",
} as const

export const TRACKING_NAME = "Buy One Gift One" as const

export function isPlanId(value: string | null): value is PlanId {
  return value === "bronze" || value === "gold"
}
