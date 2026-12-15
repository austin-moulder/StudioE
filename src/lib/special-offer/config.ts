export const META_PIXEL_ID = "1976276599649833" as const

const VIBES =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes" as const

/** Reservation length after the first Claim click (server-authoritative). */
export const RESERVATION_MS = 10 * 60 * 1000

export const COOKIE_NAME = "se_partner_event_pass" as const

export const DEAL = {
  name: "Studio E Partner Event Pass",
  shortName: "Partner Event Pass",
  price: 49,
  regularPrice: 124,
  durationDays: 14,
  redeemWithinMonths: 3,
  venueName: "Studio E",
  addressLine: "2657 W Division St",
  cityLine: "Chicago, IL",
  neighborhood: "Humboldt Park · Paseo Boricua",
  checkoutUrl: "https://studioe-danceclassestraining.com/two-week-pass-573761",
} as const

export const UTM = {
  utm_source: "partner_event",
  utm_medium: "qr_landing",
  utm_campaign: "partner_event_pass",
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
  heroEyebrow: "Partner Event Exclusive",
  heroHeadline: "You unlocked Studio E’s Partner Event Pass.",
  heroSubheadline:
    "This private rate is only available to people who attended one of our partnered events. This is your next step if you want to keep dancing, improve faster, and meet the Studio E community.",
  priceLabel: "2 weeks of unlimited Studio E classes",
  eligibilityNote: "For new students only · One-time payment · No automatic recurring charge",
  primaryCta: "Claim My $49 Pass",
  stickyCta: "Claim My $49 Pass",
  midCta: "Claim My $49 Pass",
  checkoutCta: "Complete Checkout — $49",
  reservationLabel: "Your Partner Event Pass is reserved for:",
  reservationHint: "Finish checkout before the timer hits zero to lock in this event-only rate.",
  expiredHeadline: "This event-only rate has expired.",
  expiredBody:
    "Join the waitlist to hear about the next partnered-event offer.",
  waitlistCta: "Join the Waitlist",
  waitlistHeadline: "Get the next partnered-event offer",
  waitlistBody:
    "Leave your name and email. We’ll reach out when the next Partner Event Pass opens.",
  waitlistSuccess: "You’re on the list. We’ll text or email you about the next offer.",
  benefitsHeadline: "What You Get",
  howHeadline: "How It Works",
  scheduleHeadline: "Beginner Classes You Can Use",
  scheduleBody:
    "Your pass covers unlimited Studio E classes for 14 consecutive days. These beginner-friendly sessions are a great place to start.",
  testimonialsHeadline: "What Dancers Say",
  testimonialsBody: "Real Studio E students — many started as complete beginners.",
  faqHeadline: "FAQ",
  checkoutHeadline: "Claim Your Partner Event Pass",
  checkoutHelper:
    "One-time $49 payment. No automatic membership. After purchase, text the number that reaches out so we can book your first class immediately.",
  finalHeadline: "This rate won’t stay open.",
  finalBody:
    "Partner Event Passes are reserved in 10-minute windows. Claim yours now, book your first class after purchase, and keep the momentum from the event going.",
  scarcityNote: "Event attendees only · New students · Limited reservation window",
  newMemberNote:
    "This offer is only for completely new Studio E students. Existing members cannot redeem the Partner Event Pass.",
  noRecurringNote: "This is a one-time payment. It does not start a membership or recurring charge.",
} as const

export const BENEFITS = [
  {
    title: "Two weeks of unlimited classes",
    body: "Take as many Studio E classes as you want for 14 consecutive days once your pass starts.",
  },
  {
    title: "Beginner-friendly guidance and progression",
    body: "Clear instruction, patient coaches, and a path that helps you improve faster after the event.",
  },
  {
    title: "Meet the Studio E dance community",
    body: "Keep the connections going — show up, dance, and find your people on Paseo Boricua.",
  },
] as const

export const STEPS = [
  {
    title: "Claim the pass",
    body: "Pay $49 one time on this page. Your Partner Event Pass is reserved for 10 minutes once you click Claim.",
  },
  {
    title: "Book your first class",
    body: "After purchase, text the number that reaches out. You must book your first Studio E class immediately so we can activate your pass.",
  },
  {
    title: "Attend unlimited classes for 14 days",
    body: "Your 14 consecutive days begin on the first Studio E class you attend. Redeem within 3 months of purchase.",
  },
] as const

/** Beginner-friendly classes featured for partner-event attendees. */
export const BEGINNER_SCHEDULE = [
  {
    day: "Monday",
    slots: [
      { time: "6:30 PM", label: "Salsa Beginner" },
      { time: "7:30 PM", label: "Bachata Beginner" },
    ],
  },
  {
    day: "Tuesday",
    slots: [{ time: "8:00 PM", label: "Bachata Beginner" }],
  },
  {
    day: "Wednesday",
    slots: [
      { time: "6:30 PM", label: "Salsa Beginner" },
      { time: "7:30 PM", label: "Cumbia Beginner" },
    ],
  },
  {
    day: "Thursday",
    slots: [{ time: "6:00 PM", label: "Bachata Beginner" }],
  },
  {
    day: "Saturday",
    slots: [
      { time: "11:00 AM", label: "Salsa Beginner" },
      { time: "12:00 PM", label: "Bachata Beginner" },
    ],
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
    question: "Who is eligible?",
    answer:
      "New students who attended a partnered external event, popup lesson, dance congress, or community activation. Existing Studio E members are not eligible.",
  },
  {
    question: "When does the 14-day period start?",
    answer:
      "Your 14 consecutive days begin on the first Studio E class you attend. You must redeem within 3 months of purchase, and you must book that first class immediately after checkout by texting the number that reaches out.",
  },
  {
    question: "Is this recurring?",
    answer:
      "No. The Partner Event Pass is a one-time $49 payment. There is no automatic recurring charge and it does not start a membership on its own.",
  },
  {
    question: "What happens after two weeks?",
    answer:
      "You can roll your $49 into your first full month of classes if you continue with Studio E. We’ll share the next-step options after your pass — nothing renews automatically.",
  },
  {
    question: "Can I attend multiple styles?",
    answer:
      "Yes. Unlimited means you can take any eligible Studio E classes during your 14 days — salsa, bachata, cumbia, and other beginner-friendly sessions on the schedule.",
  },
  {
    question: "Where is Studio E?",
    answer: "Studio E, 2657 W Division St, Chicago, IL — Humboldt Park on Paseo Boricua.",
  },
] as const

export type ReservationStatus = "idle" | "active" | "expired"

export type ReservationResponse = {
  status: ReservationStatus
  expiresAt: number | null
  remainingMs: number
  serverNow: number
}

export function formatReservationClock(remainingMs: number): string {
  const totalSeconds = Math.max(0, Math.ceil(remainingMs / 1000))
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`
}
