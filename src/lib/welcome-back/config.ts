export const META_PIXEL_ID = "1976276599649833" as const

const VIBES =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes" as const

/** 11:59 PM Chicago time on December 31, 2026 (CST, UTC−6). */
export const OFFER_ENDS_MS = Date.parse("2026-12-31T23:59:00-06:00")

export const DEAL = {
  name: "Studio E Welcome Back Pass",
  shortName: "Welcome Back Pass",
  price: 49,
  regularPrice: 124,
  durationDays: 14,
  redeemWithinMonths: 3,
  venueName: "Studio E",
  addressLine: "2657 W Division St",
  cityLine: "Chicago, IL",
  neighborhood: "Humboldt Park · Paseo Boricua",
  checkoutUrl: "https://studioe-danceclassestraining.com/two-week-pass-573761",
  membershipUrl: "/membership",
} as const

export const UTM = {
  utm_source: "reactivation",
  utm_medium: "landing",
  utm_campaign: "welcome_back",
} as const

export const PHOTOS = [
  `${VIBES}/Wide_group.jpg`,
  `${VIBES}/DSC05837.jpg`,
  `${VIBES}/DSC05366.jpg`,
  `${VIBES}/DSC05448.jpg`,
  `${VIBES}/DSC05316.jpg`,
  `${VIBES}/IMG_1101.JPG`,
] as const

export const COPY = {
  heroEyebrow: "Welcome Back",
  heroHeadline: "Welcome back. Two weeks unlimited for $49.",
  heroSubheadline:
    "You found Studio E, then life got loud. Through December 31 at 11:59 PM, two weeks of unlimited classes are $49. If you stay after that, we roll your $49 into any membership you choose.",
  priceLabel: "2 weeks of unlimited Studio E classes",
  eligibilityNote:
    "For people coming back · One-time payment · No automatic recurring charge",
  primaryCta: "Come Back for $49",
  stickyCta: "Come Back for $49",
  midCta: "Come Back for $49",
  checkoutCta: "Complete Checkout — $49",
  offerEndsLabel: "Welcome-back rate ends",
  offerEndsWhen: "Thursday, December 31 · 11:59 PM CT",
  offerEndsHint: "Open through 11:59 PM Central on December 31. Then this rate closes.",
  expiredHeadline: "This welcome-back rate has ended.",
  expiredBody:
    "The $49 pass closed December 31 at 11:59 PM CT. Classes and memberships are still open if you want to walk back in.",
  expiredCta: "See Memberships",
  benefitsHeadline: "What You Get",
  creditEyebrow: "If you stay",
  creditHeadline: "Your $49 rolls into any membership you choose.",
  creditBody:
    "The pass is two weeks. If you decide to keep dancing after that, we apply your $49 toward whatever membership you pick. You choose the plan. Nothing starts on its own.",
  howHeadline: "How It Works",
  scheduleHeadline: "Class Schedule",
  scheduleBody: "Your pass covers unlimited Studio E classes for 14 consecutive days.",
  testimonialsHeadline: "What Dancers Say",
  testimonialsBody: "Real Studio E students — many started unsure, rusty, or brand new to the floor.",
  faqHeadline: "FAQ",
  checkoutHeadline: "Come back for $49",
  checkoutHelper:
    "One-time $49 payment. No automatic membership. After purchase, text the number that reaches out so we can book your first class.",
  creditCheckoutNote:
    "If you stay after the two weeks, this $49 rolls into any membership you choose.",
  finalHeadline: "December 31. 11:59 PM. Then this rate closes.",
  finalBody:
    "Two weeks of unlimited classes for $49, for people who meant to be here and drifted. Come back before the year ends. If you stay, that $49 goes toward any membership you want.",
  scarcityNote: "Welcome-back rate · Ends December 31, 11:59 PM CT",
  audienceNote:
    "For people who connected with Studio E and went quiet, and who are not on an active membership.",
  noRecurringNote:
    "This is a one-time payment. It does not start a membership or a recurring charge.",
} as const

export const BENEFITS = [
  {
    title: "Two weeks of unlimited classes",
    body: "Take as many Studio E classes as you want for 14 consecutive days once your pass starts.",
  },
  {
    title: "A soft landing if you’re rusty",
    body: "Clear instruction and patient coaches. Come back at the level you’re actually at — beginner is welcome, and so is picking the thread back up.",
  },
  {
    title: "The room is still here",
    body: "Same floor on Paseo Boricua. Show up, dance, and find your people again.",
  },
] as const

export const STEPS = [
  {
    title: "Claim the pass",
    body: "Pay $49 one time before 11:59 PM Central on December 31.",
  },
  {
    title: "Book your first class",
    body: "After purchase, text the number that reaches out. Book your first Studio E class so we can activate your pass.",
  },
  {
    title: "Dance unlimited for 14 days",
    body: "Your 14 consecutive days begin on the first Studio E class you attend. Redeem within 3 months of purchase.",
  },
  {
    title: "Stay if you want to",
    body: "If you decide to continue, we roll your $49 into any membership you choose. If you don’t, the pass ends. Nothing renews automatically.",
  },
] as const

export const SCHEDULE_IMAGE =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Popups/Schedule_Jan27.png"

export const TESTIMONIALS = [
  {
    name: "Jose M.",
    quote:
      "Had a great experience at Studio E. Austin was very helpful and patient, this is a great opportunity for beginners and seasoned dancers to learn and improve their skills. Highly recommended!",
    outcome: "Welcoming · skill growth",
    photo: PHOTOS[2],
  },
  {
    name: "Sylvia K.",
    quote:
      "Studio E is an amazing place to learn to dance!! I was a complete beginner and Austin was able to get me to dancing salsa and bachata confidently in no time.",
    outcome: "Beginner → confident",
    photo: PHOTOS[3],
  },
  {
    name: "Emily G.",
    quote:
      "I love coming to Studio E! There’s so many fun classes and events to meet people at. The 28 day salsa challenge has helped me so much become a more confident social dancer.",
    outcome: "Confidence · community",
    photo: PHOTOS[1],
  },
] as const

export const FAQS = [
  {
    question: "Who is this for?",
    answer:
      "People who connected with Studio E and went quiet — you inquired, visited, took a class, or meant to start and life got in the way. This rate is for coming back. It is not for anyone currently on an active Studio E membership.",
  },
  {
    question: "When does this offer end?",
    answer:
      "11:59 PM Central Time on Thursday, December 31, 2026. After that, this $49 welcome-back rate closes.",
  },
  {
    question: "When does the 14-day period start?",
    answer:
      "Your 14 consecutive days begin on the first Studio E class you attend. You must redeem within 3 months of purchase, and you must book that first class immediately after checkout by texting the number that reaches out.",
  },
  {
    question: "Is this a membership?",
    answer:
      "No. The Welcome Back Pass is a one-time $49 payment. There is no automatic recurring charge and it does not start a membership on its own.",
  },
  {
    question: "What if I want to stay after two weeks?",
    answer:
      "If you decide to stay, we roll your $49 into any membership you choose. You pick the plan. Nothing renews automatically, and you can also simply let the pass end.",
  },
  {
    question: "Can I attend multiple styles?",
    answer:
      "Yes. Unlimited means you can take any eligible Studio E classes during your 14 days — salsa, bachata, cumbia, and the other sessions on the schedule.",
  },
  {
    question: "Where is Studio E?",
    answer: "Studio E, 2657 W Division St, Chicago, IL — Humboldt Park on Paseo Boricua.",
  },
] as const
