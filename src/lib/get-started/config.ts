/**
 * Config for /get-started — $39 couples private lesson landing.
 */

export const CHECKOUT_URL =
  "https://link.fastpaydirect.com/payment-link/6aea178900921ddbe8ee16db" as const

export const UTM = {
  utm_source: "get_started",
  utm_medium: "landing",
  utm_campaign: "private_39",
} as const

export const PRICING = {
  regular: 150,
  sale: 39,
  savings: 111,
  savingsPercentLabel: "74% off",
  duration: "60-minute couples private",
} as const

export const LOCATION = {
  line: "2657 W Division Street, Chicago, IL 60622",
  short: "2657 W Division St · Humboldt Park",
  neighborhood: "Humboldt Park · Paseo Boricua",
} as const

const CHALLENGE_ASSET_BASE =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/28-day-challenge" as const

const VIBES_BASE =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes" as const

export const IMAGES = {
  hero: `${VIBES_BASE}/Arik_Private.PNG`,
  practice: `${CHALLENGE_ASSET_BASE}/DSC05764%20(1).jpg`,
  community: `${CHALLENGE_ASSET_BASE}/IMG_2657.JPG`,
  vibes: [
    {
      src: `${VIBES_BASE}/DSC05448.jpg`,
      alt: "Dancers smiling and dancing together at Studio E",
    },
    {
      src: `${VIBES_BASE}/IMG_1101.JPG`,
      alt: "Studio E instructor teaching Latin dance",
    },
    {
      src: `${VIBES_BASE}/DSC05366.jpg`,
      alt: "Studio E community on the dance floor",
    },
  ],
} as const

export const VIDEO_EMBED = "https://www.youtube.com/embed/-q-yfv1YEI0" as const

export const COPY = {
  brand: "Studio E",
  pageTitle: "Couples Private Dance Lesson for $39 | Studio E Chicago",
  metaDescription:
    "Book a 60-minute couples private dance lesson at Studio E for $39 (normally $150). Learn together in Humboldt Park, Chicago. Sign up for an eligible program together after and get your private back.",
  positioning: "The fastest way for you two to feel comfortable dancing together.",
  heroHeadline: "Get Your Couples Private Dance Lesson for $39.",
  heroSubheadline:
    "Get 60 minutes of personalized dance instruction for you and your partner at Studio E, normally $150. One private, both of you — built around your goals, your level, and the kind of dancing you want to do together.",
  primaryCta: "Claim Our $39 Couples Private",
  stickyCta: "Claim Our $39 Couples Private",
  trustMicrocopy:
    "Secure checkout. $39 covers both of you. After purchase, reply with 2–3 times that work next week and which dance you'd like to learn together: salsa, bachata, cumbia, merengue, chacha, twerk, afrocuban, reggaeton.",
  promoEyebrow: "Special promotion in your session",
  promoHeadline: "Sign up together after your private — get the whole private back.",
  promoBody:
    "During your couples private, we’ll share a special promotion. If you sign up for any eligible Studio E program together after the private, you get the cost of your entire private back — for free.",
  valueHeadline: "Why start with a couples private",
  stepsHeadline: "How it works",
  whoHeadline: "Who this is for",
  topicsHeadline: "What you can work on together",
  proofHeadline: "Chicago’s Latin social dance community",
  proofBody:
    "Confidence through movement. Belonging before perfection. Street-style Latin social dancing in Humboldt Park.",
  scarcityHeadline: "Couples Privates Available This Month",
  scarcityLine: (n: number) => `Only ${n} of 20 Couples Privates Remaining`,
  rolloverEyebrow: "Special promotion in your session",
  rolloverHeadline: "Sign up together after the private — get your entire private back.",
  rolloverBody:
    "During your session, we’ll offer a special promotion. If you both sign up for any eligible Studio E program together after the private, you get the cost of your entire private back — for free. You’re never obligated to enroll.",
  finalHeadline: "Learn to Dance Together.",
  finalSubheadline:
    "Start with one focused couples private and leave knowing exactly what to work on next — as a pair.",
} as const

export const VALUE_CARDS = [
  {
    title: "Instruction built for two",
    body: "One private for both of you, focused on your goals, level, and pace as a couple.",
  },
  {
    title: "Learn what you actually want",
    body: "Pick the style and skills that matter to you two — not a one-size-fits-all curriculum.",
  },
  {
    title: "Build confidence together",
    body: "Clarify the basics so group classes, dates, and socials feel less overwhelming as a pair.",
  },
  {
    title: "Beginner couples welcome",
    body: "No experience required. We’ll meet you both where you are and help you move together.",
  },
] as const

export const STEPS = [
  {
    title: "Purchase your couples private",
    body: "Secure your $39 lesson for both of you through checkout below. Scheduling comes after payment.",
  },
  {
    title: "Reply with 2–3 available times",
    body: "After purchase, reply with times that work for both of you during the following week.",
  },
  {
    title: "Reply with your preferred topic",
    body: "Choose what you want to work on together: salsa, bachata, cumbia, merengue, chacha, twerk, reggaeton, heels, or styling.",
  },
  {
    title: "Show up together and start dancing",
    body: "Arrive at Studio E as a couple, ready for 60 minutes of focused, personalized instruction.",
  },
] as const

export const WHO_FOR = [
  "Couples who want to learn to dance together",
  "Beginner couples with little or no dance experience",
  "Partners who feel awkward in group classes",
  "Couples preparing for a wedding, date night, social, or trip",
  "Pairs who want faster progress than a group class alone",
] as const

export const TOPICS = [
  "Salsa",
  "Bachata",
  "Cumbia",
  "Merengue",
  "Cha-cha",
  "Timing and rhythm",
  "Basic steps",
  "Partner connection",
  "Leading or following",
  "Confidence on the social dance floor",
] as const

export const TESTIMONIALS = [
  {
    name: "Jose M.",
    quote:
      "Had a great experience at Studio E. Austin was very helpful and patient, this is a great opportunity for beginners and seasoned dancers to learn and improve their skills. Highly recommended!",
  },
  {
    name: "Sylvia K.",
    quote:
      "Studio E is an amazing place to learn to dance!! I was a complete beginner and Austin was able to get me to dancing salsa and bachata confidently in no time.",
  },
  {
    name: "Emily G.",
    quote:
      "I love coming to Studio E! There’s so many fun classes and events to meet people at. The 28 day salsa challenge has helped me so much become a more confident social dancer.",
  },
] as const

export const FAQS = [
  {
    question: "Is this really only $39?",
    answer:
      "Yes. This is $39 for a full 60-minute couples private dance lesson at Studio E — both of you, one price.",
  },
  {
    question: "What is the normal price?",
    answer: "A standard 60-minute private lesson at Studio E is $150. This couples offer is $39.",
  },
  {
    question: "Is this private for couples?",
    answer:
      "Yes. This $39 private is designed for you and your partner. Both of you attend the same 60-minute session, and $39 covers the couple.",
  },
  {
    question: "What styles can we learn?",
    answer:
      "You can request salsa, bachata, cumbia, merengue, cha-cha, twerk, afrocuban, reggaeton, heels, styling, and related fundamentals like timing, basic steps, partner connection, leading, or following.",
  },
  {
    question: "We have never danced before. Is this for us?",
    answer:
      "Yes. This couples private is beginner-friendly and built around your level as a pair. No experience required.",
  },
  {
    question: "How do we schedule after purchasing?",
    answer:
      "After checkout, reply with 2–3 available times during the following week and which dance you'd like to learn together. We’ll confirm your lesson from there.",
  },
  {
    question: "When will we hear from Studio E?",
    answer:
      "After you purchase, you’ll receive instructions to reply with your availability and preferred topic so we can book your couples private.",
  },
  {
    question: "What’s the special promotion after the private?",
    answer:
      "During your session, we’ll share a special promotion. If you sign up for any eligible Studio E program together after the private, you get the cost of your entire private back — for free. You’re never obligated to enroll.",
  },
  {
    question: "Where is Studio E located?",
    answer: "Studio E is at 2657 W Division Street, Chicago, IL 60622 (Humboldt Park / Paseo Boricua).",
  },
  {
    question: "What happens if we need to reschedule?",
    answer:
      "Private appointments and lessons follow a 24-hour reschedule policy. A reschedule requested within 24 hours of the appointment start will not be honored, and the private will be forfeited.",
  },
] as const

export const CAPACITY = {
  total: 20,
  minDisplay: 2,
  maxDisplay: 6,
  storageKey: "studioe_get_started_privates_v1",
} as const
