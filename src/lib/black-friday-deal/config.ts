/**
 * Black Friday New Year Resolution deal — /black-friday-deal
 * Pay for January Gold ($124) → unlimited classes all December free,
 * then 8 classes/month in January. No renewal until Feb 1, 2027.
 * Completely new members only (existing + past members ineligible).
 *
 * Launch: Fri Nov 27, 2026 · 7:00 AM America/Chicago
 * Ends:   Fri Nov 27, 2026 · 7:00 PM America/Chicago (12 hours)
 */

export const META_PIXEL_ID = "1976276599649833" as const

/** Staff / CRM identification — passed into checkout query params. */
export const STAFF_PROMO_TAG = "BF_NY_RESOLUTION_GOLD_2026" as const

export const CHECKOUT_URL =
  "https://studioe-danceclassestraining.com/black-friday-deal" as const

export const UTM = {
  utm_source: "meta",
  utm_medium: "paid_social",
  utm_campaign: "black_friday_ny_resolution_gold",
} as const

/** Extra params so staff can identify Black Friday deal purchases. */
export const CHECKOUT_PROMO_PARAMS = {
  promo: "black_friday_ny_resolution",
  tag: STAFF_PROMO_TAG,
  offer: "pay_january_december_free",
  staff_flag: STAFF_PROMO_TAG,
} as const

export const LAUNCH_MS = Date.parse("2026-11-27T07:00:00-06:00")
export const EXPIRE_MS = Date.parse("2026-11-27T19:00:00-06:00")
export const RENEWAL_MS = Date.parse("2027-02-01T00:00:00-06:00")

export const PRICING = {
  /** Locked-in Gold Plan rate when signing up before first class (membership page). */
  goldRate: 124,
  /** Standard Gold Plan rate without the first-class discount. */
  goldRegular: 169,
  billingLabel: "every 28 days",
  renewalLabel: "February 1, 2027",
} as const

export const CAPACITY = {
  total: 20,
  startLeft: 20,
  endLeft: 1,
} as const

export const VENUE = {
  name: "Studio E",
  addressLine: "2657 W Division St",
  cityLine: "Chicago, IL 60622",
  neighborhood: "Humboldt Park · Paseo Boricua",
  email: "studioelatindance@gmail.com",
  phone: "(816) 419-6279",
  phoneTel: "+18164196279",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=2657+W+Division+St,+Chicago,+IL+60622&output=embed",
} as const

export const SOCIAL = {
  instagramUrl: "https://www.instagram.com/the_studio_e/",
  instagramHandle: "@the_studio_e",
  googleReviewsUrl:
    "https://www.google.com/maps/place/Studio+E/@41.90265,-87.69418,17z/data=!4m6!3m5!1s0x880fd33a872cc87d:0xeecb5e416ff48003!8m2!3d41.90265!4d-87.69418!16s%2Fg%2F11l6v0xqk0",
  googleRating: 4.9,
  googleReviewCount: 73,
} as const

const VIBES =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes" as const

export const ASSETS = {
  hero: `${VIBES}/Wide_group.jpg`,
  gallery: [
    { src: `${VIBES}/Wide_group.jpg`, alt: "Studio E group class on the dance floor" },
    { src: `${VIBES}/DSC05837.jpg`, alt: "Dancers moving together at Studio E Chicago" },
    { src: `${VIBES}/DSC05366.jpg`, alt: "High-energy Latin dance class at Studio E" },
    { src: `${VIBES}/DSC05448.jpg`, alt: "Members smiling and connecting at Studio E" },
    { src: `${VIBES}/DSC05316.jpg`, alt: "Partnerwork practice at Studio E" },
    { src: `${VIBES}/IMG_1101.JPG`, alt: "Instructor leading a Studio E class" },
  ],
  schedule:
    "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Popups/Schedule_Jan27.png",
  scheduleAlt: "Studio E class schedule",
  testimonialVideoEmbed: "https://www.youtube.com/embed/-q-yfv1YEI0",
} as const

/** Soft schedule note — Saturday weekend-warrior block not shown on the flyer. */
export const SCHEDULE_NOTE = {
  headline: "Class schedule",
  body: "A look at the weekly Studio E lineup you’ll use with this membership.",
  saturdayNote:
    "Saturdays also include weekend-warrior programming not shown on the schedule image: Yoga 10 AM, Pilates 11 AM, Salsa 11 AM, and Bachata 12 PM.",
} as const

export type OfferPhase = "prelaunch" | "live" | "expired"

export function getOfferPhase(nowMs: number = Date.now()): OfferPhase {
  if (nowMs < LAUNCH_MS) return "prelaunch"
  if (nowMs >= EXPIRE_MS) return "expired"
  return "live"
}

/**
 * Spots remaining during the live window: linear trickle from 20 → 1.
 * Pre-launch shows full capacity; expired shows sold out.
 */
export function getPassesLeft(nowMs: number = Date.now()): number {
  if (nowMs < LAUNCH_MS) return CAPACITY.total
  if (nowMs >= EXPIRE_MS) return 0
  const progress = (nowMs - LAUNCH_MS) / (EXPIRE_MS - LAUNCH_MS)
  return Math.max(
    CAPACITY.endLeft,
    Math.round(CAPACITY.startLeft - progress * (CAPACITY.startLeft - CAPACITY.endLeft))
  )
}

export const COPY = {
  pageTitle: "Black Friday: Pay for January, December Free | Studio E",
  metaDescription:
    "Start your New Year resolution early at Studio E. Pay for January Gold ($124), get unlimited classes all December free, then 8 classes/month in January. Completely new members only. 20 passes. Fri Nov 27, 7 AM–7 PM Chicago.",
  offerName: "Black Friday New Year Resolution",
  stickyPrelaunch: "Black Friday deal opens Friday 7:00 AM · Countdown",
  stickyLive: "Black Friday deal ends Friday 7:00 PM · Only",
  stickyExpired: "This Black Friday deal has ended",
  heroEyebrow: "Black Friday · Completely new members only",
  heroHeadline: "Start Your New Year Resolution Early",
  heroSubheadline:
    "Pay for January and get all of December free. Unlimited classes in December, then roll into 8 classes per month in January — and your membership won’t renew until February 1, 2027.",
  conceptLine: "Pay for January. Get all of December free.",
  primaryCta: "Claim December Free + January Gold",
  stickyCta: "Claim December Free + January Gold",
  prelaunchCta: "Opens Friday at 7:00 AM",
  expiredCta: "Offer ended Friday at 7:00 PM",
  newMemberBanner:
    "COMPLETELY NEW MEMBERS ONLY · Existing and past members are not eligible",
  creditBanner:
    "Unlimited classes in December free · January = 8 classes/month · No renewal until Feb 1, 2027",
  valueHeadline: "What’s included",
  howHeadline: "How it works",
  mediaHeadline: "The room you’ll train in",
  mediaBody: "Studio E class energy — street-style Latin dance, real people, real progress.",
  proofHeadline: "Why dancers stay at Studio E",
  proofBody: "Google reviews from people who came for the dance and stayed for the community.",
  faqHeadline: "FAQ",
  urgencyHeadline: "Only 20 passes · 12 hours only",
  urgencyBody:
    "This offer launches Friday, November 27 at 7:00 AM and disappears at 7:00 PM Chicago time. When the 20 passes are gone — or the clock hits 7 PM — the link stops.",
  checkoutHeadline: "Claim your New Year resolution deal",
  checkoutHelper: `Pay $${PRICING.goldRate} for January Gold · Unlimited December free · No renewal until ${PRICING.renewalLabel}`,
  checkoutFallback: "Open checkout in a new tab",
  finalHeadline: "Pay for January. Get all of December free.",
  finalBody: `Completely new members only. Gold Plan $${PRICING.goldRate}. Unlimited December + 8 classes/month in January. Must purchase on this page before Friday 7:00 PM.`,
  accessNote:
    "December is unlimited classes. In January you roll into Gold’s 8 classes per month. Your membership does not renew until February 1, 2027 — then every 28 days. Message us before then to cancel.",
  countdownToLaunch: "Opens in",
  countdownToExpire: "Ends in",
  offerEnded: "This Black Friday deal ended at 7:00 PM on Friday, November 27.",
  offerNotOpen: "Checkout opens Friday, November 27 at 7:00 AM Chicago time.",
} as const

export const VALUE_STACK = [
  {
    title: "All of December — unlimited classes, free",
    body: "Start your resolution early. Dance as much as you want at Studio E through December.",
  },
  {
    title: "January — Gold Plan, 8 classes per month",
    body: `You pay $${PRICING.goldRate} for January and roll into the Gold Plan’s 8 classes every 4 weeks.`,
  },
  {
    title: "No renewal until February 1, 2027",
    body: "Your membership will not renew until February 1, 2027. After that it renews every 28 days.",
  },
  {
    title: "Cancel with a message",
    body: "To cancel, send us a message before February 1, 2027. No complicated cancellation terms.",
  },
  {
    title: "Street-style Latin dance + community",
    body: "Salsa, Bachata, and more — beginner-friendly, no partner required, on Paseo Boricua.",
  },
  {
    title: "Completely new members only",
    body: "Existing members and past members are not eligible. This deal is for people who have never been Studio E members.",
  },
] as const

export const STEPS = [
  {
    title: "Purchase",
    body: `Claim this deal on this page for $${PRICING.goldRate}. Completely new members only — existing and past members are not eligible.`,
  },
  {
    title: "Dance unlimited in December",
    body: "Your December access is free and unlimited. Show up, take classes, build the habit before the new year.",
  },
  {
    title: "January Gold, then decide by Feb 1",
    body: "In January you get 8 classes per month on Gold. Membership does not renew until February 1, 2027. Message us before then to cancel; otherwise it renews every 28 days.",
  },
] as const

/** Verbatim Google / site testimonials already used on Studio E landings. */
export const TESTIMONIALS = [
  {
    name: "Jose M.",
    quote:
      "Had a great experience at Studio E. Austin was very helpful and patient, this is a great opportunity for beginners and seasoned dancers to learn and improve their skills. Highly recommended!",
    link: "https://maps.app.goo.gl/9GS6sBGT2XaBC58LA",
    outcome: "Welcoming instructors · skill growth",
  },
  {
    name: "Sylvia K.",
    quote:
      "Studio E is an amazing place to learn to dance!! I was a complete beginner and Austin was able to get me to dancing salsa and bachata confidently in no time.",
    link: "https://maps.app.goo.gl/HPLEJRjhfzVNs5jp9",
    outcome: "Beginner → confident social dancer",
  },
  {
    name: "Emily G.",
    quote:
      "I love coming to Studio E! There’s so many fun classes and events to meet people at. The 28 day salsa challenge has helped me so much become a more confident social dancer. I can’t wait for summer and more salsa with Studio E.",
    link: "https://maps.app.goo.gl/SxfKnQnBZmfk67ua6",
    outcome: "Confidence · belonging · enjoyment",
  },
  {
    name: "Karla",
    quote:
      "The people I've met are absolutely amazing. They've become part of my chosen family. The classes are incredible, and I always leave having learned something new. The instructors create an environment where I feel comfortable asking questions, growing, and challenging myself.",
    link: SOCIAL.googleReviewsUrl,
    outcome: "Belonging · supportive community",
  },
  {
    name: "Janet Tan",
    quote:
      "What's different here is Austin. As the owner and founder, he's built something truly special: a welcoming, supportive community centered around Latin dance. Everyone is so friendly and encouraging, whether you're a total beginner or more advanced.",
    link: SOCIAL.googleReviewsUrl,
    outcome: "Welcoming · beginner-friendly",
  },
  {
    name: "Aisolis Ramos",
    quote:
      "I had the best time at Studio E! I went to a free class yesterday and brought a friend with me, and we both left smiling the whole way home. The atmosphere was welcoming, fun, and supportive.",
    link: SOCIAL.googleReviewsUrl,
    outcome: "Enjoyment · welcoming vibe",
  },
] as const

export const FAQS = [
  {
    question: "Who qualifies?",
    answer:
      "Completely new Studio E members only. Existing members and past members are not eligible for this deal.",
  },
  {
    question: "What exactly is free?",
    answer:
      "All of December — unlimited Studio E classes — is included free when you pay for January Gold on this page.",
  },
  {
    question: "What do I get in January?",
    answer:
      "You roll into the Gold Plan: 8 classes per month. You pay $124 for January as part of this deal.",
  },
  {
    question: "When does my membership renew?",
    answer:
      "It will not renew until February 1, 2027. After that, it renews every 28 days at the Gold Plan rate unless you cancel.",
  },
  {
    question: "How do I cancel?",
    answer:
      "Send us a message before February 1, 2027. That’s all you need to do. We do not refund purchases after they are made.",
  },
  {
    question: "Do I need dance experience?",
    answer:
      "No. Studio E is beginner-friendly. Come ready to learn — no partner required.",
  },
  {
    question: "Can I combine this with another offer?",
    answer: `This deal already includes the locked-in first-class Gold rate (normally $${PRICING.goldRegular}; you pay $${PRICING.goldRate} for January) plus unlimited December free. It cannot be combined with any other promotions.`,
  },
  {
    question: "When does this Black Friday offer end?",
    answer:
      "Friday, November 27, 2026 at 7:00 PM America/Chicago — 12 hours after the 7:00 AM launch. Only 20 passes are available. Must purchase through this page.",
  },
] as const

export const CONFIRMATION = {
  pageTitle: "Deal Confirmed | Studio E Black Friday",
  headline: "You’re in — December free + January Gold confirmed",
  body: `Thanks for starting your New Year resolution early at Studio E. You paid $${PRICING.goldRate} for January Gold. All of December is unlimited classes free. In January you get 8 classes per month. Your membership will not renew until February 1, 2027.`,
  nextSteps: [
    "Watch for your checkout confirmation email/receipt.",
    "Dance unlimited in December — show up and take classes.",
    "In January you’ll be on Gold (8 classes/month).",
    "Message us before February 1, 2027 if you want to cancel; otherwise membership renews every 28 days starting then.",
    "Questions? Email studioelatindance@gmail.com or call (816) 419-6279.",
  ],
  staffNote: `Staff tag: ${STAFF_PROMO_TAG}`,
} as const
