import {
  CHECKOUT_URL,
  FAQS as BASE_FAQS,
  META_PIXEL_ID,
  PHOTOS,
  PLANS,
  RECIPIENT,
  STEPS,
  STUDIO,
  WHY,
} from "@/lib/buy-one-gift-one/config"

export { CHECKOUT_URL, META_PIXEL_ID, PHOTOS, PLANS, RECIPIENT, STEPS, STUDIO, WHY }
export type { PlanId } from "@/lib/buy-one-gift-one/config"
export { isPlanId } from "@/lib/buy-one-gift-one/config"

/** 11:59 PM Chicago time on December 25, 2026 (CST, UTC−6). */
export const OFFER_ENDS_MS = Date.parse("2026-12-25T23:59:00-06:00")

export const COPY = {
  headerLabel: "Christmas gift",
  eyebrow: "Christmas at Studio E · Paseo Boricua",
  offerLine: "Buy a 28-Day Membership. Gift 28 Days of Dance.",
  headline: "Give Someone You Love 28 Days of Dance",
  subheadline:
    "Join Studio E, then gift a full month of Latin dance, confidence, community, and unforgettable nights to someone special.",
  primaryCta: "Get Bronze & Gift Their Month",
  stickyCta: "Get Bronze & Gift 28 Days",
  urgency:
    "Christmas offer ends December 25 at 11:59pm or when gift memberships sell out.",
  offerEnded: "This Christmas gift offer ended December 25 at 11:59pm.",
  whyHeadline: "Better than another gift that gets unwrapped and forgotten",
  whyBody:
    "Most presents get opened once. Twenty-eight days at Studio E is something you can do together — and something they can keep.",
  plansHeadline: "Get Bronze. Gift 28 Days.",
  plansBody:
    "You join Bronze on the normal 4-week membership. They receive one free 28-day guest membership. That gift is for one person, lasts 28 days, and does not renew on its own.",
  checkoutHeadline: "Complete checkout",
  checkoutHelper: "Enter your details below to start Bronze and gift their 28 days.",
  recipientHeadline: "What they receive",
  howHeadline: "How it works",
  faqHeadline: "FAQ",
  finalHeadline: "Give them the month. Dance it with them.",
  finalBody:
    "Get Bronze before December 25 at 11:59pm. We’ll have a gift certificate at the studio so the surprise lands the way you want it to.",
  redeemHeadline: "After checkout, text their name",
  redeemBody:
    "Reply to the confirmation text with the gift recipient’s name. Do this within 3 months of purchase. If you do not, the membership renews 28 days after the initial payment.",
} as const

export const FAQS = BASE_FAQS

export const UTM = {
  utm_source: "christmas",
  utm_medium: "landing",
  utm_campaign: "christmas_gift",
} as const

export const TRACKING_NAME = "Christmas Gift" as const
