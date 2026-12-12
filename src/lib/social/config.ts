/**
 * Monthly Friday intro lesson + social RSVP landing (/social).
 * Socials run on the last Friday of every month.
 */

export const SOCIAL_TIME_ZONE = "America/Chicago" as const

/** First monthly social under the last-Friday cadence. */
export const FIRST_MONTHLY_SOCIAL_KEY = "2027-01-29" as const

export const SOCIAL_CADENCE = "Last Friday of every month" as const

export const UPCOMING_SOCIALS_COUNT = 6 as const

export const RSVP_FORM = {
  id: "a5zi6OeuMxKDAXasoveA",
  url: "https://api.leadconnectorhq.com/widget/form/a5zi6OeuMxKDAXasoveA",
  name: "Friday Intro Lesson & Social RSVP",
} as const

export const VENUE = {
  name: "Studio E",
  addressLine: "2657 W Division St",
  cityLine: "Chicago, IL 60622",
  neighborhood: "Humboldt Park",
  parkingNote: "Free parking available on Washtenaw and Rockwell, and in the park.",
} as const

export const SCHEDULE = {
  introLabel: "Free Intro Lesson: 7:00–8:00 PM",
  socialLabel: "Social Dancing: 7:30–10:00 PM",
  introShort: "7:00–8:00 PM",
  socialShort: "7:30–10:00 PM",
} as const

export const ASSETS = {
  hero:
    "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes/DSC05366.jpg",
  gallery: [
    {
      src: "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes/DSC05448.jpg",
      alt: "Dancers smiling and dancing together at a Studio E Friday social",
    },
    {
      src: "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes/IMG_1101.JPG",
      alt: "Studio E instructor teaching Latin dance before Friday social dancing",
    },
  ],
  testimonialVideoEmbed: "https://www.youtube.com/embed/-q-yfv1YEI0",
} as const

export type FridayTheme = {
  /** YYYY-MM-DD in America/Chicago */
  dateKey: string
  title: string
  public: boolean
  note?: string
}

/** Optional named themes for specific monthly socials. */
export const MONTHLY_SOCIAL_THEMES: readonly FridayTheme[] = [] as const

export const BENEFITS = [
  {
    title: "Learn without feeling lost",
    body: "A beginner-friendly intro lesson gets you moving before the social starts.",
  },
  {
    title: "Come solo, leave connected",
    body: "No partner required. Meet people through movement instead of awkward small talk.",
  },
  {
    title: "Dance in a real community",
    body: "Enjoy Salsa, Bachata, Latin music, and a welcoming Humboldt Park dance floor.",
  },
] as const

export const STEPS = [
  {
    title: "RSVP",
    body: "Choose the free intro lesson, the social, or both.",
  },
  {
    title: "Arrive at Studio E",
    body: "Come to 2657 W Division St by 7:00 PM.",
  },
  {
    title: "Learn, connect, and dance",
    body: "Take the intro lesson, then stay for social dancing from 7:30–10:00 PM.",
  },
] as const

export const TESTIMONIALS = [
  {
    name: "Jose M.",
    quote:
      "Had a great experience at Studio E. Austin was very helpful and patient, this is a great opportunity for beginners and seasoned dancers to learn and improve their skills. Highly recommended!",
    link: "https://maps.app.goo.gl/9GS6sBGT2XaBC58LA",
  },
  {
    name: "Sylvia K.",
    quote:
      "Studio E is an amazing place to learn to dance!! I was a complete beginner and Austin was able to get me to dancing salsa and bachata confidently in no time.",
    link: "https://maps.app.goo.gl/HPLEJRjhfzVNs5jp9",
  },
  {
    name: "Emily G.",
    quote:
      "I love coming to Studio E! There’s so many fun classes and events to meet people at. The 28 day salsa challenge has helped me so much become a more confident social dancer. I can’t wait for summer and more salsa with Studio E.",
    link: "https://maps.app.goo.gl/SxfKnQnBZmfk67ua6",
  },
] as const

export const FAQS = [
  {
    question: "Do I need a partner?",
    answer: "No. Come solo — no partner required.",
  },
  {
    question: "I’ve never danced before. Is this for me?",
    answer:
      "Yes. The intro lesson is beginner-friendly and designed to get you moving before the social starts.",
  },
  {
    question: "What should I wear?",
    answer: "Comfortable clothes and shoes you can move in.",
  },
  {
    question: "What time should I arrive?",
    answer: "Arrive by 7:00 PM for the free intro lesson. Social dancing runs 7:30–10:00 PM.",
  },
  {
    question: "What is free?",
    answer:
      "Your first intro dance lesson is free with RSVP. That covers the 7:00–8:00 PM beginner-friendly intro.",
  },
  {
    question: "Is the intro lesson really free?",
    answer: "Yes. The first intro lesson is free with RSVP.",
  },
  {
    question: "How long is the social?",
    answer: "Social dancing runs from 7:30–10:00 PM.",
  },
  {
    question: "Is there an age requirement?",
    answer: "All ages are welcome.",
  },
  {
    question: "What happens after I RSVP?",
    answer:
      "We’ll send you the details so you know exactly what to expect — where to go, when to arrive, and how the night works.",
  },
  {
    question: "When is the social?",
    answer:
      "Studio E socials are on the last Friday of every month. Free intro lesson 7:00–8:00 PM, then social dancing 7:30–10:00 PM.",
  },
  {
    question: "Is there a donation?",
    answer:
      "The first intro lesson is free with RSVP. Monthly Friday socials ask for a $10–$25 donation at the door to help pay instructors. Most attendees give $15–$25.",
  },
] as const

type ChicagoParts = {
  year: number
  month: number
  day: number
  weekday: number // 0 Sun … 6 Sat
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
}

function getChicagoParts(date: Date): ChicagoParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SOCIAL_TIME_ZONE,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date)

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? ""

  return {
    year: Number(get("year")),
    month: Number(get("month")),
    day: Number(get("day")),
    weekday: WEEKDAY_MAP[get("weekday")] ?? 0,
  }
}

function toDateKey(year: number, month: number, day: number) {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`
}

/** Last Friday of a calendar month (1-indexed month). */
export function getLastFridayOfMonth(year: number, month: number) {
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate()
  const lastWeekday = new Date(Date.UTC(year, month - 1, lastDay)).getUTCDay()
  const offset = (lastWeekday - 5 + 7) % 7
  return { year, month, day: lastDay - offset }
}

export function formatFridayLabel(year: number, month: number, day: number) {
  const utc = new Date(Date.UTC(year, month - 1, day, 18, 0, 0))
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(utc)
}

export function formatThemeDateLabel(dateKey: string) {
  const [y, m, d] = dateKey.split("-").map(Number)
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(Date.UTC(y, m - 1, d, 18, 0, 0)))
}

export function findTheme(dateKey: string): FridayTheme | null {
  return MONTHLY_SOCIAL_THEMES.find((t) => t.dateKey === dateKey) ?? null
}

export type SocialDateParts = {
  year: number
  month: number
  day: number
  dateKey: string
  dateLabel: string
  shortLabel: string
  theme: FridayTheme | null
  themeTitle: string
}

/** Next `count` last-Friday socials on/after today (Chicago), never before Jan 29, 2027. */
export function getUpcomingMonthlySocials(
  count: number = UPCOMING_SOCIALS_COUNT,
  now: Date = new Date()
): SocialDateParts[] {
  const today = getChicagoParts(now)
  const todayKey = toDateKey(today.year, today.month, today.day)
  const floorKey = FIRST_MONTHLY_SOCIAL_KEY

  let year = today.year
  let month = today.month
  if (todayKey < floorKey) {
    year = 2027
    month = 1
  }

  const results: SocialDateParts[] = []
  // Scan enough months to fill `count` (safety cap avoids infinite loops).
  for (let i = 0; i < count + 24 && results.length < count; i += 1) {
    const fri = getLastFridayOfMonth(year, month)
    const dateKey = toDateKey(fri.year, fri.month, fri.day)
    if (dateKey >= todayKey && dateKey >= floorKey) {
      const theme = findTheme(dateKey)
      results.push({
        year: fri.year,
        month: fri.month,
        day: fri.day,
        dateKey,
        dateLabel: formatFridayLabel(fri.year, fri.month, fri.day),
        shortLabel: formatThemeDateLabel(dateKey),
        theme,
        themeTitle: theme?.title ?? "Monthly Friday Social",
      })
    }
    month += 1
    if (month > 12) {
      month = 1
      year += 1
    }
  }
  return results
}

export type UpcomingFridayInfo = {
  dateKey: string
  year: number
  month: number
  day: number
  dateLabel: string
  theme: FridayTheme | null
  isPublic: boolean
  themeTitle: string
  cadence: typeof SOCIAL_CADENCE
  upcoming: SocialDateParts[]
  /** Kept for older call sites; unused under monthly cadence. */
  nextPublic: {
    dateKey: string
    dateLabel: string
    theme: FridayTheme
  } | null
}

export function getUpcomingFridayInfo(now: Date = new Date()): UpcomingFridayInfo {
  const upcoming = getUpcomingMonthlySocials(UPCOMING_SOCIALS_COUNT, now)
  const next = upcoming[0]
  if (!next) {
    // Fallback should never hit once floor dates exist.
    const fri = getLastFridayOfMonth(2027, 1)
    return {
      dateKey: toDateKey(fri.year, fri.month, fri.day),
      year: fri.year,
      month: fri.month,
      day: fri.day,
      dateLabel: formatFridayLabel(fri.year, fri.month, fri.day),
      theme: null,
      isPublic: true,
      themeTitle: "Monthly Friday Social",
      cadence: SOCIAL_CADENCE,
      upcoming: [],
      nextPublic: null,
    }
  }

  const isPublic = next.theme ? next.theme.public : true
  return {
    dateKey: next.dateKey,
    year: next.year,
    month: next.month,
    day: next.day,
    dateLabel: next.dateLabel,
    theme: next.theme,
    isPublic,
    themeTitle: next.themeTitle,
    cadence: SOCIAL_CADENCE,
    upcoming,
    nextPublic: null,
  }
}

/** @deprecated Use getUpcomingMonthlySocials — kept for any stray imports. */
export function getNextFridayParts(now: Date = new Date()) {
  const next = getUpcomingMonthlySocials(1, now)[0]
  if (!next) return getLastFridayOfMonth(2027, 1)
  return { year: next.year, month: next.month, day: next.day }
}
