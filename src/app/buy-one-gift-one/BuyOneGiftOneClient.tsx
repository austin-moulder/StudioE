"use client"

import Image from "next/image"
import Link from "next/link"
import { FormEvent, useCallback, useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Check, ChevronDown, Heart, MapPin } from "lucide-react"
import StudioELogo from "@/components/StudioELogo"
import { getCountdownParts, type CountdownParts } from "@/lib/popup-class/event-time"
import { buildPopupCheckoutUrl } from "@/lib/popup-class/types"
import {
  COPY,
  FAQS,
  isPlanId,
  OFFER_ENDS_MS,
  PHOTOS,
  PLANS,
  RECIPIENT,
  STEPS,
  STUDIO,
  WHY,
  type PlanId,
} from "@/lib/buy-one-gift-one/config"

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    dataLayer?: Record<string, unknown>[]
  }
}

const UTM = {
  utm_source: "valentines",
  utm_medium: "landing",
  utm_campaign: "buy_one_gift_one",
} as const

const PURCHASE_KEY = "studioe_bogo_purchase_tracked"

function track(eventName: string, params?: Record<string, unknown>, custom = false) {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: eventName, ...params })
  if (typeof window.fbq === "function") {
    window.fbq(custom ? "trackCustom" : "track", eventName, params)
  }
}

const scrollCtaClass =
  "mx-auto flex w-full max-w-md items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF3366] to-[#FF7A5A] px-6 py-4 text-center font-montserrat text-sm font-black uppercase tracking-wide text-white shadow-[0_12px_28px_rgba(255,51,102,0.35)] transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366] focus-visible:ring-offset-2"

function OfferCountdown({ parts, ended }: { parts: CountdownParts; ended: boolean }) {
  if (ended) {
    return <p className="font-montserrat text-base font-black text-[#FF3366]">{COPY.offerEnded}</p>
  }
  const units: [string, number][] = [
    ["Days", parts.days],
    ["Hrs", parts.hours],
    ["Min", parts.minutes],
    ["Sec", parts.seconds],
  ]
  return (
    <div className="flex flex-wrap items-center justify-center gap-2" role="timer" aria-live="polite">
      {units.map(([label, value]) => (
        <div
          key={label}
          className="min-w-[4.25rem] rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-center"
        >
          <p className="font-montserrat text-2xl font-black tabular-nums text-white">
            {String(value).padStart(2, "0")}
          </p>
          <p className="mt-0.5 font-montserrat text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
            {label}
          </p>
        </div>
      ))}
    </div>
  )
}

export default function BuyOneGiftOneClient() {
  const searchParams = useSearchParams()
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [parts, setParts] = useState<CountdownParts>(() => getCountdownParts(OFFER_ENDS_MS))
  const [ended, setEnded] = useState(() => Date.now() >= OFFER_ENDS_MS)
  const [selected, setSelected] = useState<PlanId | null>(null)
  const [redeemed, setRedeemed] = useState(false)
  const [recipient, setRecipient] = useState("")
  const [startDate, setStartDate] = useState("")
  const purchasedPlan = searchParams.get("purchase")
  const purchaseConfirmed = isPlanId(purchasedPlan) ? purchasedPlan : null

  useEffect(() => {
    track("ViewContent", {
      content_name: "Buy One Gift One",
      content_category: "membership_gift",
    })
  }, [])

  useEffect(() => {
    if (!purchaseConfirmed) return
    const key = `${PURCHASE_KEY}_${purchaseConfirmed}`
    try {
      if (window.sessionStorage.getItem(key) === "1") return
      window.sessionStorage.setItem(key, "1")
    } catch {
      /* still fire once per mount if storage is blocked */
    }
    const plan = PLANS.find((item) => item.id === purchaseConfirmed)
    track("Purchase", {
      content_name: `Buy One Gift One — ${plan?.name ?? purchaseConfirmed}`,
      content_ids: [purchaseConfirmed],
      value: plan?.price,
      currency: "USD",
    })
    setSelected(purchaseConfirmed)
    document.getElementById("redeem")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [purchaseConfirmed])

  useEffect(() => {
    const tick = () => {
      const next = getCountdownParts(OFFER_ENDS_MS)
      setParts(next)
      setEnded(next.totalMs <= 0)
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [])

  const scrollToPurchase = useCallback((placement: string) => {
    track("cta_click", { content_name: "Buy One Gift One", placement }, true)
    document.getElementById("purchase")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  const choosePlan = useCallback(
    (planId: PlanId, placement: string) => {
      if (ended) return
      const plan = PLANS.find((item) => item.id === planId)
      if (!plan) return
      setSelected(planId)
      track(
        "membership_selected",
        {
          content_name: plan.name,
          content_ids: [plan.id],
          value: plan.price,
          currency: "USD",
          placement,
        },
        true
      )
      track("InitiateCheckout", {
        content_name: `Buy One Gift One — ${plan.name}`,
        content_ids: [plan.id],
        value: plan.price,
        currency: "USD",
        placement,
      })
      const url = buildPopupCheckoutUrl(plan.href, UTM, {
        placement,
        plan: plan.id,
      })
      window.open(url, "_blank", "noopener,noreferrer")
    },
    [ended]
  )

  const submitRedemption = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      const planId = selected ?? purchaseConfirmed ?? "unselected"
      track(
        "gift_redemption",
        {
          content_name: "Buy One Gift One gift redemption",
          plan: planId,
          has_start_date: Boolean(startDate),
          has_recipient: Boolean(recipient.trim()),
        },
        true
      )
      setRedeemed(true)
    },
    [purchaseConfirmed, recipient, selected, startDate]
  )

  return (
    <div className="min-h-screen scroll-smooth bg-[#1C1410] pb-24 text-white antialiased sm:pb-0">
      <div className="border-b border-white/10 bg-[#1C1410]/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2" aria-label="Studio E home">
            <StudioELogo width={32} height={32} alt="Studio E Logo" className="h-8 w-8" />
            <span className="font-montserrat text-sm font-bold tracking-wide">STUDIO E</span>
          </Link>
          <p className="font-montserrat text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF7A5A] sm:text-xs">
            Buy one · Gift one
          </p>
        </div>
      </div>

      <header className="relative isolate overflow-hidden">
        <Image
          src={PHOTOS.hero.src}
          alt={PHOTOS.hero.alt}
          fill
          priority
          className="object-cover object-center opacity-45"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#3A1020]/75 via-[#1C1410]/82 to-[#1C1410]" />
        <div className="relative mx-auto max-w-3xl px-4 pb-16 pt-12 text-center sm:px-6 sm:pt-16">
          <p className="font-montserrat text-[11px] font-bold uppercase tracking-[0.28em] text-[#FF7A5A]">
            {COPY.eyebrow}
          </p>
          <p className="mt-4 font-montserrat text-sm font-bold uppercase tracking-[0.14em] text-white/80">
            {COPY.offerLine}
          </p>
          <h1 className="mt-3 font-montserrat text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">
            {COPY.headline}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {COPY.subheadline}
          </p>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-sm text-white/70">
            <MapPin className="h-3.5 w-3.5 text-[#FF7A5A]" aria-hidden />
            {STUDIO.addressLine}, {STUDIO.cityLine} · {STUDIO.neighborhood}
          </p>
          <p className="mx-auto mt-6 max-w-lg text-sm font-semibold text-[#FFD0C2]">{COPY.urgency}</p>
          <div className="mt-4">
            <OfferCountdown parts={parts} ended={ended} />
          </div>
          <div className="mt-8">
            {ended ? (
              <p className="font-montserrat text-sm font-bold text-[#FF7A5A]">{COPY.offerEnded}</p>
            ) : (
              <button type="button" onClick={() => scrollToPurchase("hero")} className={scrollCtaClass}>
                {COPY.primaryCta}
              </button>
            )}
          </div>
        </div>
      </header>

      <section className="px-4 py-14 sm:px-6" aria-labelledby="why-heading">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={PHOTOS.partner.src}
              alt={PHOTOS.partner.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2
              id="why-heading"
              className="font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
            >
              {COPY.whyHeadline}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-white/75">{COPY.whyBody}</p>
            <ul className="mt-6 space-y-4">
              {WHY.map((item) => (
                <li key={item.title}>
                  <p className="font-montserrat text-base font-black">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{item.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section
        id="purchase"
        className="scroll-mt-6 border-t border-white/10 bg-[#14100E] px-4 py-14 sm:px-6"
        aria-labelledby="plans-heading"
      >
        <div className="mx-auto max-w-5xl">
          <h2
            id="plans-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            {COPY.plansHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-base text-white/75">{COPY.plansBody}</p>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`flex flex-col rounded-3xl border p-6 sm:p-8 ${
                  plan.featured
                    ? "border-[#E8C97A] bg-white text-[#1C1410]"
                    : "border-[#CD7F32]/50 bg-white/5 text-white"
                }`}
              >
                <p
                  className={`font-montserrat text-xs font-bold uppercase tracking-[0.18em] ${
                    plan.featured ? "text-[#B8860B]" : "text-[#E8B48A]"
                  }`}
                >
                  {plan.featured ? "Gold membership" : "Bronze membership"}
                </p>
                <h3 className="mt-2 font-montserrat text-3xl font-black">{plan.name}</h3>
                <p className={`mt-2 text-sm ${plan.featured ? "text-stone-600" : "text-white/70"}`}>
                  {plan.tagline}
                </p>
                <div className="mt-4 flex flex-wrap items-baseline gap-2">
                  <span
                    className={`font-montserrat text-xl font-bold line-through ${
                      plan.featured ? "text-stone-400" : "text-white/40"
                    }`}
                  >
                    ${plan.regular}
                  </span>
                  <span className="font-montserrat text-5xl font-black">${plan.price}</span>
                  <span className={`text-sm ${plan.featured ? "text-stone-500" : "text-white/60"}`}>
                    / {plan.cadence}
                  </span>
                </div>
                <p className={`mt-3 text-sm font-semibold ${plan.featured ? "text-stone-800" : "text-white"}`}>
                  {plan.giftGets}
                </p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {plan.buyerGets.map((item) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-sm ${
                        plan.featured ? "text-stone-700" : "text-white/85"
                      }`}
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.featured ? "text-[#B8860B]" : "text-[#E8B48A]"
                        }`}
                        aria-hidden
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  disabled={ended}
                  onClick={() => choosePlan(plan.id, "plans")}
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-2xl px-6 py-4 text-center font-montserrat text-base font-black uppercase tracking-wide text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50 ${
                    plan.featured
                      ? "bg-gradient-to-r from-yellow-500 to-yellow-600"
                      : "bg-[#CD7F32] hover:bg-[#CD7F32]/90"
                  }`}
                >
                  {ended ? "Offer ended" : plan.cta}
                </button>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-center text-sm leading-relaxed text-white/60">
            Your membership is the one that continues. Their 28 days are a guest month for one
            person and do not automatically renew.
          </p>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6" aria-labelledby="recipient-heading">
        <div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-2">
          <div>
            <h2
              id="recipient-heading"
              className="font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
            >
              {COPY.recipientHeadline}
            </h2>
            <ul className="mt-6 space-y-3">
              {RECIPIENT.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Heart className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3366]" aria-hidden />
                  <span className="text-base leading-snug text-white/85">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <button type="button" onClick={() => scrollToPurchase("recipient")} className={scrollCtaClass}>
                {COPY.primaryCta}
              </button>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image
              src={PHOTOS.friends.src}
              alt={PHOTOS.friends.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#14100E] px-4 py-14 sm:px-6" aria-labelledby="how-heading">
        <div className="mx-auto max-w-3xl">
          <h2
            id="how-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            {COPY.howHeadline}
          </h2>
          <ol className="mt-8 space-y-4">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF3366] font-montserrat text-sm font-black">
                  {index + 1}
                </span>
                <div>
                  <p className="font-montserrat text-base font-black">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6" aria-label="Studio E community">
        <div className="relative mx-auto aspect-[16/9] max-w-5xl overflow-hidden rounded-2xl">
          <Image
            src={PHOTOS.community.src}
            alt={PHOTOS.community.alt}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
      </section>

      <section
        id="redeem"
        className="scroll-mt-6 border-t border-white/10 px-4 py-14 sm:px-6"
        aria-labelledby="redeem-heading"
      >
        <div className="mx-auto max-w-xl">
          <h2
            id="redeem-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight"
          >
            {COPY.redeemHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-sm leading-relaxed text-white/75">
            {COPY.redeemBody}
          </p>
          {purchaseConfirmed ? (
            <p className="mt-4 text-center text-sm font-semibold text-[#FF7A5A]">
              {purchaseConfirmed === "gold" ? "Gold" : "Bronze"} purchase recorded. Send the gift
              details on your confirmation text.
            </p>
          ) : null}
          {redeemed ? (
            <p className="mt-6 rounded-2xl border border-[#FF3366]/40 bg-white/5 px-4 py-5 text-center text-sm leading-relaxed text-white/90">
              Gift details saved. Text the confirmation message with start date {startDate || "—"}{" "}
              and recipient {recipient || "—"}. If that text is not sent within 3 months, the
              membership renews 28 days after the initial payment.
            </p>
          ) : (
            <form onSubmit={submitRedemption} className="mt-6 space-y-3">
              <label className="block">
                <span className="mb-1.5 block font-montserrat text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                  Gift recipient
                </span>
                <input
                  required
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-[#FF3366] placeholder:text-white/40 focus:ring-2"
                  placeholder="Their name"
                  autoComplete="name"
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block font-montserrat text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                  Start date
                </span>
                <input
                  required
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-[#FF3366] focus:ring-2"
                />
              </label>
              <button type="submit" className={scrollCtaClass}>
                Save gift details
              </button>
              <p className="text-center text-xs leading-relaxed text-white/50">
                This records the redemption on this page. You still need to text those two details
                to the confirmation message.
              </p>
            </form>
          )}
        </div>
      </section>

      <section className="border-t border-white/10 bg-white px-4 py-14 text-stone-900 sm:px-6" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-xl">
          <h2 id="faq-heading" className="mb-8 text-center font-montserrat text-3xl font-black">
            {COPY.faqHeadline}
          </h2>
          <div className="divide-y divide-stone-200 border-y border-stone-200">
            {FAQS.map((item, index) => {
              const open = openFaq === index
              return (
                <div key={item.question}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? null : index)}
                      className="flex w-full items-center justify-between gap-3 py-4 text-left"
                    >
                      <span className="font-montserrat text-sm font-bold sm:text-base">{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#FF3366] transition ${open ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>
                  </h3>
                  {open ? <p className="pb-4 text-sm leading-relaxed text-stone-600">{item.answer}</p> : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#FF3366] via-[#8B1538] to-[#1C1410] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-montserrat text-3xl font-black tracking-tight sm:text-4xl">{COPY.finalHeadline}</h2>
          <p className="mx-auto mt-3 max-w-md text-white/90">{COPY.finalBody}</p>
          <p className="mt-4 text-sm font-semibold text-white">{COPY.urgency}</p>
          <div className="mt-5">
            <OfferCountdown parts={parts} ended={ended} />
          </div>
          {!ended ? (
            <div className="mt-8">
              <button
                type="button"
                onClick={() => scrollToPurchase("final")}
                className="mx-auto flex w-full max-w-md items-center justify-center rounded-2xl bg-white px-6 py-4 font-montserrat text-sm font-black uppercase tracking-wide text-[#8B1538]"
              >
                {COPY.primaryCta}
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <footer className="px-4 py-8 text-center text-xs text-white/50 sm:px-6">
        <p className="font-montserrat font-bold text-white/70">{STUDIO.name}</p>
        <p className="mt-1">
          {STUDIO.addressLine}, {STUDIO.cityLine}
        </p>
      </footer>

      {!ended ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#1C1410]/95 p-3 backdrop-blur sm:hidden">
          <button type="button" onClick={() => scrollToPurchase("sticky")} className={scrollCtaClass}>
            {COPY.stickyCta}
          </button>
        </div>
      ) : null}
    </div>
  )
}
