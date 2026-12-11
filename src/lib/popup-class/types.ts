import type { EventSchedule } from "./event-time"

export type FaqItem = {
  question: string
  answer: string
}

export type PopupClassCopy = {
  /** Small label above the accent line; defaults to "Studio E · Humboldt Park". */
  heroEyebrow?: string
  /** Overrides the default location section heading. */
  locationHeadline?: string
  accentLabel: string
  heroHeadline: string
  heroSubheadline: string
  primaryCta: string
  secondaryCta: string
  capacityNote: string
  videoHeadline: string
  galleryHeadline?: string
  galleryBody?: string
  /** Optional short explainer shown after the video (e.g. “What is Wepa?”). */
  educationHeadline?: string
  educationBody?: string
  offerHeadline: string
  /** Leave friendHeadline/friendBody empty to hide the bring-a-friend section. */
  friendHeadline: string
  friendBody: string
  priceFriendLine: string
  limitedHeadline: string
  limitedBody: string
  communityHeadline: string
  communityBody: string
  communityBadge: string | null
  finalHeadline: string
  finalBody: string
  countdownEnded: string
  stickyCta: string
  flyerAlt: string
  videoAriaLabel: string
}

/** Chrome labels that sit outside the main marketing copy block. */
export type PopupClassUiLabels = {
  startsIn: string
  locationHeadline: string
  faqHeadline: string
  limitedTo: string
  spotsLeftOne: string
  spotsLeftMany: string
  capOf: string
  ticketsLeftOne: string
  ticketsLeftMany: string
  reserveSpot: string
  checkoutHelper: string
  loadingDate: string
  openCheckoutNewTab: string
  countdownDays: string
  countdownHrs: string
  countdownMin: string
  countdownSec: string
  /** Label on the toggle (language you switch into). */
  langToggle: string
  moreWorkshops: string
  viewWorkshop: string
}

export type PopupClassTheme = {
  pageBg: string
  altBg: string
  accent: string
  accentHover: string
  soft: string
  finalFrom: string
  finalVia: string
  finalTo: string
  ctaShadow: string
  /** Text color on accent fills; defaults to white. Set dark for light accents. */
  accentText?: string
}

export const DEFAULT_POPUP_THEME: PopupClassTheme = {
  pageBg: "#1A0508",
  altBg: "#2A0A12",
  accent: "#FF2D6A",
  accentHover: "#E8255C",
  soft: "#FF8FB3",
  finalFrom: "#FF2D6A",
  finalVia: "#C4184E",
  finalTo: "#4A0A1C",
  ctaShadow: "rgba(255,45,106,0.45)",
}

/** Black and champagne gold for a quiet ballroom frame around street cha-cha. */
export const BALLROOM_POPUP_THEME: PopupClassTheme = {
  pageBg: "#0E0C0A",
  altBg: "#1A1612",
  accent: "#C6A15B",
  accentHover: "#A88645",
  accentText: "#1A1208",
  soft: "#F3E6D0",
  finalFrom: "#C6A15B",
  finalVia: "#2A2218",
  finalTo: "#0E0C0A",
  ctaShadow: "rgba(198,161,91,0.38)",
}

/** Deep blue and flag red for a quiet Dominican merengue night. */
export const DOMINICAN_POPUP_THEME: PopupClassTheme = {
  pageBg: "#071018",
  altBg: "#0E1C2C",
  accent: "#CE1126",
  accentHover: "#A50E1E",
  soft: "#D6E4F0",
  finalFrom: "#002D62",
  finalVia: "#0E1C2C",
  finalTo: "#6E1020",
  ctaShadow: "rgba(206,17,38,0.4)",
}

/** Green / white / red night palette for Mexican street-cumbia energy. */
export const MEXICAN_POPUP_THEME: PopupClassTheme = {
  pageBg: "#0B1610",
  altBg: "#13241A",
  accent: "#CE1126",
  accentHover: "#A80E1E",
  soft: "#F0C75E",
  finalFrom: "#CE1126",
  finalVia: "#8B1A1A",
  finalTo: "#006847",
  ctaShadow: "rgba(206,17,38,0.42)",
}

/** Red / black / green night palette for Afro-Cuban / pan-African energy. */
export const AFRO_CUBAN_POPUP_THEME: PopupClassTheme = {
  pageBg: "#0A0A0A",
  altBg: "#161210",
  accent: "#E31C23",
  accentHover: "#B8161C",
  soft: "#F0C75E",
  finalFrom: "#E31C23",
  finalVia: "#1A1A1A",
  finalTo: "#006B3F",
  ctaShadow: "rgba(227,28,35,0.42)",
}

/** Puerto Rican flag blue and white, with Studio E pink standing in for the red. */
export const PUERTO_RICO_POPUP_THEME: PopupClassTheme = {
  pageBg: "#061430",
  altBg: "#0C1F45",
  accent: "#FF3366",
  accentHover: "#E02D5A",
  soft: "#9CC7FF",
  finalFrom: "#FF3366",
  finalVia: "#0A3161",
  finalTo: "#061430",
  ctaShadow: "rgba(255,51,102,0.4)",
}

/** Deep plum / magenta palette matching the Pose With Confidence flyer. */
export const POSING_POPUP_THEME: PopupClassTheme = {
  pageBg: "#14061A",
  altBg: "#22102B",
  accent: "#E0408A",
  accentHover: "#C22F74",
  soft: "#F3C6DD",
  finalFrom: "#E0408A",
  finalVia: "#7A1E62",
  finalTo: "#2A0B33",
  ctaShadow: "rgba(224,64,138,0.42)",
}

/** Soft sage / sand palette for yoga + pilates recharge energy. */
export const RECHARGE_POPUP_THEME: PopupClassTheme = {
  pageBg: "#0E1714",
  altBg: "#15241E",
  accent: "#6FA382",
  accentHover: "#5B8C6E",
  soft: "#E4D5B8",
  finalFrom: "#6FA382",
  finalVia: "#3E5F4F",
  finalTo: "#0E1714",
  ctaShadow: "rgba(111,163,130,0.4)",
}

export const DEFAULT_POPUP_UI_EN: PopupClassUiLabels = {
  startsIn: "Starts in",
  locationHeadline: "Where We Dance",
  faqHeadline: "FAQ",
  limitedTo: "Limited to {n} attendees",
  spotsLeftOne: "{n} spot left",
  spotsLeftMany: "{n} spots left",
  capOf: "Cap of {n} total tickets",
  ticketsLeftOne: "Only {n} ticket left · Cap of {capacity}",
  ticketsLeftMany: "Only {n} tickets left · Cap of {capacity}",
  reserveSpot: "Reserve Your Spot",
  checkoutHelper: "Complete checkout below. {priceLine}.",
  loadingDate: "Loading date…",
  openCheckoutNewTab: "open checkout in a new tab",
  countdownDays: "Days",
  countdownHrs: "Hrs",
  countdownMin: "Min",
  countdownSec: "Sec",
  langToggle: "Español",
  moreWorkshops: "More Upcoming Workshops",
  viewWorkshop: "View class",
}

export type PopupClassLandingConfig = {
  id: string
  checkoutUrl: string
  /** When true, CTAs scroll to an on-page iframe of checkoutUrl instead of navigating away. */
  embedCheckout?: boolean
  spotsStorageKey: string
  /** Random spots-left range; defaults to the shared popup range when omitted. */
  spotsRange?: { min: number; max: number }
  theme?: PopupClassTheme
  /** Cultural color stripe at the top of the page. */
  bannerStripe?: "mexican" | "pan-african" | "puerto-rico" | "dominican" | "ballroom"
  /**
   * Occurrences that are sold out (YYYY-MM-DD, event time zone). The page skips them,
   * shows the notice, and returns to normal once those dates pass.
   * `body` supports {soldOutDate} and {nextDate}.
   */
  soldOut?: {
    dates: readonly string[]
    headline: string
    body: string
  }
  utm: {
    utm_source: string
    utm_medium: string
    utm_campaign: string
  }
  event: EventSchedule & {
    name: string
    format: string
    durationLabel: string
    price: number
    /** When set, show strikethrough compare-at (e.g. $30) vs today’s price (e.g. $0). */
    compareAtPrice?: number
    capacity: number
    venueName: string
    addressLine: string
    cityLine: string
    neighborhood: string
    mapsEmbedSrc: string
  }
  assets: {
    flyer: string
    /** Intrinsic flyer size for non-square flyers; square is assumed when omitted. */
    flyerSize?: { width: number; height: number }
    video?: string
  }
  gallery?: {
    images: readonly string[]
    imageAlt: string
  }
  /** Bulleted list under the education section; `lead` renders bold. */
  learnPoints?: readonly { lead: string; rest: string }[]
  /** Shows the venue address as a pill near the top of the hero. */
  addressInHero?: boolean
  process?: {
    headline: string
    steps: readonly { time?: string; title: string; body: string }[]
  }
  copy: PopupClassCopy
  offerBullets: readonly string[]
  offerTerms: readonly string[]
  faqs: readonly FaqItem[]
  /** Optional redirects to other free first classes or the workshops hub. */
  exploreLinks?: readonly {
    href: string
    label: string
    note?: string
  }[]
  /**
   * Optional Spanish pack. When present, a language toggle appears at the top of the page.
   * English uses the top-level copy/bullets/faqs; Spanish swaps these fields in.
   */
  spanish?: {
    durationLabel: string
    copy: PopupClassCopy
    offerBullets: readonly string[]
    offerTerms: readonly string[]
    faqs: readonly FaqItem[]
    ui: PopupClassUiLabels
  }
}

export function buildPopupCheckoutUrl(
  checkoutUrl: string,
  utm: PopupClassLandingConfig["utm"],
  extraParams?: Record<string, string>
) {
  const url = new URL(checkoutUrl)
  Object.entries(utm).forEach(([key, value]) => {
    if (!url.searchParams.has(key)) url.searchParams.set(key, value)
  })
  if (typeof window !== "undefined") {
    const incoming = new URLSearchParams(window.location.search)
    ;["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"].forEach(
      (key) => {
        const value = incoming.get(key)
        if (value) url.searchParams.set(key, value)
      }
    )
  }
  if (extraParams) {
    Object.entries(extraParams).forEach(([key, value]) => {
      url.searchParams.set(key, value)
    })
  }
  return url.toString()
}

export const CANT_MAKE_THIS_WEEK_FAQ: FaqItem = {
  question: "What if I can’t make it this week?",
  answer:
    "Still grab your ticket. You’ll get first dibs on the next class so you don’t get sold out again — we hold these several times per month.",
}

export const CANT_MAKE_THIS_WEEK_FAQ_ES: FaqItem = {
  question: "¿Y si no puedo esta semana?",
  answer:
    "Compra tu boleto igual. Te damos prioridad para la próxima clase para que no se agote — las hacemos varias veces al mes.",
}

export function fillTemplate(template: string, vars: Record<string, string | number>) {
  return Object.entries(vars).reduce(
    (out, [key, value]) => out.replaceAll(`{${key}}`, String(value)),
    template
  )
}
