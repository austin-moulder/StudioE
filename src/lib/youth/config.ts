/**
 * Chicago Latin Dance Youth Program landing.
 * Primary conversion: Youth Program Info Request form.
 * Secondary: First class free — unlock a massive discount when you
 * sign up for Bronze or Gold during that class.
 */

export const META_PIXEL_ID = "1976276599649833" as const

export const YOUTH_TIME_ZONE = "America/Chicago" as const

/** @deprecated Prefer rolling first-class-free enrollment. */
export const YOUTH_START = {
  year: 2027,
  month: 1,
  day: 1,
  label: "January 2027",
  short: "JAN 2027",
  yearLabel: "2027",
} as const

/** @deprecated Prefer getYouthStartMonday only for legacy callers. */
export function getYouthStartMonday(_now: Date = new Date()): Date {
  return new Date(Date.UTC(YOUTH_START.year, YOUTH_START.month - 1, YOUTH_START.day, 18, 0, 0))
}

export function formatYouthStartLabel(_date?: Date): string {
  return YOUTH_START.label
}

export function formatYouthStartShort(_date?: Date): string {
  return YOUTH_START.short
}

export const PROGRAM = {
  name: "Chicago Latin Dance Youth Program",
  venueName: "Studio E",
  addressLine: "2657 W Division St",
  cityLine: "Chicago, IL",
  neighborhood: "Humboldt Park · Paseo Boricua",
  daysLabel: "Tuesday – Thursday",
  sessionWeeks: 4,
  performanceBlockMonths: 4,
} as const

export const ASSETS = {
  playing:
    "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Youth/DSC05903.jpg",
  group:
    "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Youth/DSC05911.jpg",
} as const

export const HERO_FACTS = [
  { label: "Ages", value: "5–17 (split into 2 groups)" },
  { label: "Time", value: "5:15 – 6:15 PM" },
  { label: "Days", value: "Tuesday – Thursday" },
  { label: "Location", value: "2657 W Division St, Chicago" },
] as const

export const HERO_TAGS = [
  "Beginner-friendly",
  "No partner required",
  "First class free",
] as const

export const AGE_GROUPS = [
  {
    id: "littles",
    ages: "Ages 5–12",
    time: "5:15 – 6:15 PM",
    body: "Playful after-school movement, rhythm, coordination, confidence, friendship, and respect. Same hour as teens—split into their own group.",
    curriculumHeadline: "Curriculum",
    curriculum: [
      "Socialization activities that help kids connect and feel welcome",
      "Mini consent training—asking, listening, and respecting boundaries",
      "How to respect your body and others on and off the dance floor",
      "Basic dance drills and rhythm drills set to Latin music",
      "Coordination, balance, and listening skills through games and movement",
      "Confidence and joy—no partner or experience required",
    ],
  },
  {
    id: "teens",
    ages: "Ages 13–17",
    time: "5:15 – 6:15 PM",
    body: "Latin social dance foundations, strength, musicality, partner connection, confidence, and self-expression. Same hour as younger dancers—split into their own group.",
    curriculumHeadline: "Curriculum",
    curriculum: [
      "Beginning strength training and exercise for dancers",
      "All fundamentals for social dancing: salsa, bachata, cumbia, and merengue",
      "Timing, basic steps, partner connection, leading, and following",
      "Musicality and how to feel comfortable on a social dance floor",
      "Respectful partnering and clear communication with classmates",
      "Room to grow technique, stamina, and self-expression",
    ],
  },
] as const

/** Offer: first class free, then choose a plan in class for the discounted rate. */
export const OFFER = {
  headline: "First Class Free",
  subheadline: "Unlock a massive discount when you sign up during class",
  note: "Bring your child to their first youth class on us. If you enroll in Bronze or Gold during that class, you lock in the discounted plan rate.",
} as const

/** Plans parents choose — discounted rates unlock when signing up during the free first class. */
export const PLANS = [
  {
    id: "bronze",
    name: "Bronze",
    regular: 120,
    price: 99,
    cadence: "every 4 weeks",
    frequency: "1 class per week",
    href: "https://link.fastpaydirect.com/payment-link/6ab3f511baea3cadef54ed93",
    cta: "Choose Youth Bronze",
    includes: [
      "1 class per week",
      "Monthly billing every 4 weeks",
      "Make-up flexibility across Tuesday–Thursday",
      "Showcase every 4-month block",
      "No 16-week lock-in",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    regular: 220,
    price: 149,
    cadence: "every 4 weeks",
    frequency: "2 classes per week",
    featured: true,
    href: "https://link.fastpaydirect.com/payment-link/6ab3f553baea3cadef54ed96",
    cta: "Choose Youth Gold",
    includes: [
      "2 classes per week",
      "Monthly billing every 4 weeks",
      "Make-up flexibility across Tuesday–Thursday",
      "Showcase every 4-month block",
      "No 16-week lock-in",
    ],
  },
] as const

export const CONTACT_FORM = {
  id: "ZgTxqbTAMAqPuL3ylojP",
  url: "https://api.leadconnectorhq.com/widget/form/ZgTxqbTAMAqPuL3ylojP",
  name: "Youth Program Info Request",
} as const

export const COPY = {
  announcement:
    "FIRST CLASS FREE · UNLOCK A MASSIVE DISCOUNT WHEN YOU SIGN UP IN CLASS",
  heroHeadline: "Give Your Child a Place to Move, Make Friends, and Grow.",
  heroSubheadline:
    "Beginner-friendly Latin dance classes for kids and teens in Humboldt Park, with flexible Tuesday–Thursday scheduling and age-appropriate instruction.",
  primaryCta: "Get Youth Program Details",
  secondaryCta: "See Plans & Free First Class",
  formHeadline: "Youth Program Info Request",
  formBody:
    "Have questions about age groups, schedules, or getting started? Leave your information and we’ll text or call you shortly.",
  offerHeadline: "Two Groups. One Hour.",
  offerBody:
    "Ages 5–17 meet Tuesday–Thursday from 5:15–6:15 PM. We split into two age-appropriate groups in the same time slot.",
  howHeadline: "How It Works",
  howBody: "Try a class free. Lock in the discount when you enroll in person.",
  pricingHeadline: "First Class Free",
  pricingBody:
    "Your child’s first youth class is on us. During that class, you can enroll in Bronze or Gold and unlock a massive discount off the regular plan rate.",
  pricingNote:
    "Choose the plan that fits your schedule—1 class per week or 2. Discounted pricing is available when you sign up during the free first class.",
  plansHeadline: "Choose Bronze or Gold",
  plansBody:
    "Sign up during your free first class to unlock the discounted rates below.",
  trustHeadline: "What Parents Want to Know",
  finalHeadline: "Still Have Questions?",
  finalBody:
    "Submit the short form and Studio E will help you get your child started—age group, schedule, and next steps.",
  contactNav: "Contact",
} as const

export const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Submit the short form",
    body: "Share your info so we can reach you quickly about the youth program.",
  },
  {
    step: "2",
    title: "Bring your child to class",
    body: "Their first youth class is free—come Tuesday, Wednesday, or Thursday from 5:15–6:15 PM.",
  },
  {
    step: "3",
    title: "Sign up during class",
    body: "Enroll in Bronze or Gold while you’re there and unlock a massive discount on the plan rate.",
  },
  {
    step: "4",
    title: "Keep dancing",
    body: "Your child continues on a flexible monthly plan with make-up options across Tuesday–Thursday.",
  },
] as const

export const TRUST_POINTS = [
  "First class free",
  "Massive discount when you enroll during that class",
  "Age-appropriate instruction",
  "Beginner-friendly · consent & respectful partnering",
  "Flexible Tuesday–Thursday scheduling",
  "Humboldt Park location · showcase every 4 months",
] as const

export const FAQS = [
  {
    question: "What ages are accepted?",
    answer:
      "Ages 5–17. We split into two groups (roughly 5–12 and 13–17) so instruction stays age-appropriate.",
  },
  {
    question: "What time does each age group meet?",
    answer:
      "Both groups meet 5:15–6:15 PM, Tuesday through Thursday. Kids and teens are split into two groups during that same hour.",
  },
  {
    question: "Which days can my child attend?",
    answer:
      "Tuesday through Thursday. Your child can come on any of those days—it does not have to be the same weekday every week.",
  },
  {
    question: "Does my child need dance experience?",
    answer:
      "No. Classes are beginner-friendly and built around age-appropriate fundamentals.",
  },
  {
    question: "Does my child need a partner?",
    answer: "No. Dancers can come alone and learn with the group.",
  },
  {
    question: "What happens if my child misses class?",
    answer:
      "Make the class up later that same week or the following week on another Tuesday, Wednesday, or Thursday.",
  },
  {
    question: "Is the first class really free?",
    answer:
      "Yes. Your child’s first youth class is free. During that class, you can enroll in Bronze or Gold and unlock a massive discount on the regular plan rate.",
  },
  {
    question: "How do I unlock the discount?",
    answer:
      "Sign up for the Bronze or Gold plan during your child’s free first class. That’s when the discounted rates are available.",
  },
  {
    question: "What’s the difference between Bronze and Gold?",
    answer:
      "Bronze is 1 class per week at $99 every 4 weeks (regularly $120). Gold is 2 classes per week at $149 every 4 weeks (regularly $220).",
  },
  {
    question: "Is there a long-term commitment?",
    answer:
      "No. Plans are monthly—every 4 weeks is one session. There is no 16-week lock-in.",
  },
  {
    question: "How does enrollment work?",
    answer:
      "Most parents start by submitting the info form so we can help with age group and schedule. Then bring your child to their free first class and enroll in Bronze or Gold while you’re there to lock in the discount.",
  },
  {
    question: "What should my child wear?",
    answer:
      "Comfortable clothes they can move in, and shoes they can dance in. Avoid heavy outdoor boots; sneakers or dance shoes work well.",
  },
  {
    question: "How do I ask questions before enrolling?",
    answer:
      "Submit the Youth Program Info Request form on this page. We’ll text or call you shortly to help you get started.",
  },
] as const

/** Compatibility helpers for older imports. */
export function getYouthCopy() {
  return {
    ...COPY,
    startLabel: formatYouthStartLabel(),
    contactLink: COPY.primaryCta,
    contactHeadline: COPY.formHeadline,
    contactBody: COPY.formBody,
  }
}

export function getYouthFaqs() {
  return FAQS
}

export const WHY_POINTS = TRUST_POINTS
