"use client"

import Image from "next/image"
import Link from "next/link"
import { FormEvent, useCallback, useEffect, useRef, useState } from "react"
import { Check, ChevronDown, MapPin } from "lucide-react"
import StudioELogo from "@/components/StudioELogo"
import { buildPopupCheckoutUrl } from "@/lib/popup-class/types"
import {
  BEGINNER_SCHEDULE,
  BENEFITS,
  COPY,
  DEAL,
  FAQS,
  formatReservationClock,
  PHOTOS,
  SCHEDULE_IMAGE,
  STEPS,
  TESTIMONIALS,
  UTM,
  type ReservationResponse,
  type ReservationStatus,
} from "@/lib/special-offer/config"

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    dataLayer?: Record<string, unknown>[]
  }
}

function trackMeta(eventName: string, params?: Record<string, unknown>) {
  if (typeof window === "undefined") return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event: eventName, ...params })
  if (typeof window.fbq === "function") {
    window.fbq("track", eventName, params)
  }
}

const ctaClass =
  "mx-auto flex w-full max-w-md items-center justify-center rounded-2xl bg-gradient-to-r from-[#FF3366] to-[#FF7A5A] px-6 py-4 text-center font-montserrat text-sm font-black uppercase tracking-wide text-white shadow-[0_12px_28px_rgba(255,51,102,0.35)] transition hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1410] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"

function ReservationTimer({
  remainingMs,
  status,
}: {
  remainingMs: number
  status: ReservationStatus
}) {
  if (status !== "active") return null
  return (
    <div
      className="mx-auto max-w-sm rounded-2xl border border-[#FF3366]/45 bg-black/45 px-4 py-4 text-center"
      role="timer"
      aria-live="polite"
      aria-label={COPY.reservationLabel}
    >
      <p className="font-montserrat text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
        {COPY.reservationLabel}
      </p>
      <p className="mt-2 font-montserrat text-4xl font-black tabular-nums text-[#FF7A5A] sm:text-5xl">
        {formatReservationClock(remainingMs)}
      </p>
      <p className="mt-2 text-xs leading-relaxed text-white/65">{COPY.reservationHint}</p>
    </div>
  )
}

function ClaimButton({
  label,
  onClick,
  disabled,
  loading,
  variant = "primary",
}: {
  label: string
  onClick: () => void
  disabled?: boolean
  loading?: boolean
  variant?: "primary" | "light"
}) {
  const className =
    variant === "light"
      ? "mx-auto flex w-full max-w-md items-center justify-center rounded-2xl bg-white px-6 py-4 font-montserrat text-base font-black uppercase tracking-wide text-[#8B1538] transition hover:bg-white/95 disabled:cursor-not-allowed disabled:opacity-50"
      : ctaClass

  return (
    <button type="button" onClick={onClick} disabled={disabled || loading} className={className}>
      {loading ? "Reserving…" : label}
    </button>
  )
}

export default function SpecialOfferClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [status, setStatus] = useState<ReservationStatus>("idle")
  const [expiresAt, setExpiresAt] = useState<number | null>(null)
  const [remainingMs, setRemainingMs] = useState(0)
  const [checkoutSrc, setCheckoutSrc] = useState<string | null>(null)
  const [claiming, setClaiming] = useState(false)
  const [hydrated, setHydrated] = useState(false)
  const [waitlistName, setWaitlistName] = useState("")
  const [waitlistEmail, setWaitlistEmail] = useState("")
  const [waitlistPhone, setWaitlistPhone] = useState("")
  const [waitlistState, setWaitlistState] = useState<"idle" | "submitting" | "done" | "error">(
    "idle"
  )
  const [waitlistError, setWaitlistError] = useState<string | null>(null)
  const syncSkewRef = useRef(0)

  const applyReservation = useCallback((data: ReservationResponse) => {
    syncSkewRef.current = Date.now() - data.serverNow
    setStatus(data.status)
    setExpiresAt(data.expiresAt)
    setRemainingMs(data.remainingMs)
  }, [])

  useEffect(() => {
    trackMeta("ViewContent", {
      content_name: DEAL.name,
      content_category: "partner_event_pass",
      value: DEAL.price,
      currency: "USD",
    })

    let cancelled = false
    ;(async () => {
      try {
        const res = await fetch("/api/special-offer/reserve", { method: "GET", cache: "no-store" })
        if (!res.ok || cancelled) return
        const data = (await res.json()) as ReservationResponse
        if (!cancelled) applyReservation(data)
      } catch {
        /* keep idle */
      } finally {
        if (!cancelled) setHydrated(true)
      }
    })()

    return () => {
      cancelled = true
    }
  }, [applyReservation])

  useEffect(() => {
    if (status !== "active" || expiresAt == null) return

    const tick = () => {
      const serverAlignedNow = Date.now() - syncSkewRef.current
      const next = Math.max(0, expiresAt - serverAlignedNow)
      setRemainingMs(next)
      if (next <= 0) {
        setStatus("expired")
        trackMeta("Lead", {
          content_name: `${DEAL.name} — Reservation Expired`,
          placement: "timer",
        })
      }
    }

    tick()
    const id = window.setInterval(tick, 250)
    return () => window.clearInterval(id)
  }, [status, expiresAt])

  useEffect(() => {
    if (status !== "active") {
      setCheckoutSrc(null)
      return
    }
    setCheckoutSrc(buildPopupCheckoutUrl(DEAL.checkoutUrl, UTM, { placement: "embed" }))
  }, [status])

  const scrollToId = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })
  }, [])

  const claimPass = useCallback(
    async (placement: string) => {
      if (status === "expired") {
        scrollToId("waitlist")
        return
      }

      setClaiming(true)
      try {
        const res = await fetch("/api/special-offer/reserve", {
          method: "POST",
          cache: "no-store",
        })
        const data = (await res.json()) as ReservationResponse
        applyReservation(data)

        if (data.status === "active") {
          trackMeta("InitiateCheckout", {
            content_name: DEAL.name,
            value: DEAL.price,
            currency: "USD",
            placement,
          })
          scrollToId("checkout")
        } else if (data.status === "expired") {
          scrollToId("waitlist")
        }
      } catch {
        /* stay on page */
      } finally {
        setClaiming(false)
      }
    },
    [applyReservation, scrollToId, status]
  )

  const submitWaitlist = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault()
      setWaitlistState("submitting")
      setWaitlistError(null)
      try {
        const res = await fetch("/api/special-offer/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: waitlistName,
            email: waitlistEmail,
            phone: waitlistPhone,
          }),
        })
        const data = (await res.json()) as { message?: string; error?: string }
        if (!res.ok) {
          setWaitlistState("error")
          setWaitlistError(data.error || "Could not join waitlist.")
          return
        }
        setWaitlistState("done")
        trackMeta("Lead", {
          content_name: `${DEAL.name} — Waitlist`,
          placement: "expired_waitlist",
        })
      } catch {
        setWaitlistState("error")
        setWaitlistError("Could not join waitlist. Try again.")
      }
    },
    [waitlistEmail, waitlistName, waitlistPhone]
  )

  const isExpired = status === "expired"
  const canCheckout = status === "active" && remainingMs > 0
  const claimDisabled = claiming || !hydrated

  return (
    <div
      className="min-h-screen scroll-smooth bg-[#1C1410] pb-24 text-white antialiased sm:pb-0"
      style={{ ["--popup-accent" as string]: "#FF3366" }}
    >
      {/* Minimal landing chrome — QR / partner-event friendly */}
      <div className="border-b border-white/10 bg-[#1C1410]/95 px-4 py-3 backdrop-blur sm:px-6">
        <div className="mx-auto flex max-w-xl items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2" aria-label="Studio E home">
            <StudioELogo width={32} height={32} alt="Studio E Logo" className="h-8 w-8" />
            <span className="font-montserrat text-sm font-bold tracking-wide">STUDIO E</span>
          </Link>
          <p className="font-montserrat text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF7A5A] sm:text-xs">
            Partner Event Pass
          </p>
        </div>
      </div>

      {/* 1. Hero */}
      <header className="relative isolate overflow-hidden">
        <Image
          src={PHOTOS[0]}
          alt="Studio E dancers together on the floor"
          fill
          priority
          className="object-cover object-center opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1410]/70 via-[#1C1410]/80 to-[#1C1410]" />
        <div className="relative mx-auto max-w-xl px-4 pb-14 pt-10 sm:px-6 sm:pt-14">
          <p className="text-center font-montserrat text-[11px] font-bold uppercase tracking-[0.28em] text-[#FF3366]">
            {COPY.heroEyebrow} · {DEAL.neighborhood}
          </p>
          <h1 className="mt-3 text-center font-montserrat text-3xl font-black leading-[1.1] tracking-tight sm:text-5xl">
            {COPY.heroHeadline}
          </h1>
          <p className="mx-auto mt-4 max-w-md text-center text-base leading-relaxed text-white/85 sm:text-lg">
            {COPY.heroSubheadline}
          </p>

          <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#FF3366]/40 bg-black/40 px-5 py-5 text-center">
            <p className="font-montserrat text-xs font-bold uppercase tracking-[0.18em] text-[#FF7A5A]">
              {DEAL.shortName}
            </p>
            <p className="mt-2 font-montserrat text-2xl font-bold text-white/40 line-through">
              ${DEAL.regularPrice}
            </p>
            <p className="font-montserrat text-6xl font-black text-[#FF7A5A]">${DEAL.price}</p>
            <p className="mt-1 text-sm text-white/80">{COPY.priceLabel}</p>
            <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {COPY.eligibilityNote}
            </p>
            <p className="mt-3 flex items-center justify-center gap-1.5 text-sm text-white/75">
              <MapPin className="h-3.5 w-3.5 text-[#FF3366]" aria-hidden />
              {DEAL.addressLine}, {DEAL.cityLine}
            </p>
          </div>

          {canCheckout ? (
            <div className="mt-6">
              <ReservationTimer remainingMs={remainingMs} status={status} />
            </div>
          ) : null}

          <div className="mt-8">
            {isExpired ? (
              <div className="text-center">
                <p className="font-montserrat text-lg font-black text-[#FF3366]">
                  {COPY.expiredHeadline}
                </p>
                <p className="mx-auto mt-2 max-w-sm text-sm text-white/75">{COPY.expiredBody}</p>
                <div className="mt-5">
                  <ClaimButton
                    label={COPY.waitlistCta}
                    onClick={() => scrollToId("waitlist")}
                    variant="primary"
                  />
                </div>
              </div>
            ) : (
              <ClaimButton
                label={COPY.primaryCta}
                onClick={() => claimPass("hero")}
                disabled={claimDisabled}
                loading={claiming}
              />
            )}
          </div>
          <p className="mx-auto mt-4 max-w-sm text-center text-xs leading-relaxed text-white/55">
            {COPY.noRecurringNote}
          </p>
        </div>
      </header>

      {/* 2. Benefits */}
      <section
        className="border-t border-white/10 px-4 py-14 sm:px-6"
        aria-labelledby="benefits-heading"
      >
        <div className="mx-auto max-w-xl">
          <h2
            id="benefits-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            {COPY.benefitsHeadline}
          </h2>
          <ul className="mt-8 space-y-4">
            {BENEFITS.map((item) => (
              <li
                key={item.title}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-4"
              >
                <div className="flex items-start gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3366]" aria-hidden />
                  <div>
                    <p className="font-montserrat text-base font-black">{item.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{item.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3. How it works */}
      <section
        className="border-t border-white/10 bg-[#14100E] px-4 py-14 sm:px-6"
        aria-labelledby="how-heading"
      >
        <div className="mx-auto max-w-xl">
          <h2
            id="how-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            {COPY.howHeadline}
          </h2>
          <ol className="mt-8 space-y-4">
            {STEPS.map((step, i) => (
              <li
                key={step.title}
                className="flex items-start gap-4 rounded-xl border border-white/10 bg-white/5 px-4 py-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF3366] font-montserrat text-sm font-black text-white">
                  {i + 1}
                </span>
                <div>
                  <p className="font-montserrat text-base font-black">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/80">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* CTA #2 */}
          <div className="mt-10">
            {isExpired ? (
              <ClaimButton label={COPY.waitlistCta} onClick={() => scrollToId("waitlist")} />
            ) : (
              <ClaimButton
                label={COPY.midCta}
                onClick={() => claimPass("how_it_works")}
                disabled={claimDisabled}
                loading={claiming}
              />
            )}
          </div>
          {canCheckout ? (
            <div className="mt-6">
              <ReservationTimer remainingMs={remainingMs} status={status} />
            </div>
          ) : null}
        </div>
      </section>

      {/* 4. Beginner schedule */}
      <section
        className="border-t border-white/10 px-4 py-14 sm:px-6"
        aria-labelledby="schedule-heading"
      >
        <div className="mx-auto max-w-xl">
          <h2
            id="schedule-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            {COPY.scheduleHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-base text-white/75">
            {COPY.scheduleBody}
          </p>
          <div className="mt-8 space-y-3">
            {BEGINNER_SCHEDULE.map((row) => (
              <div
                key={row.day}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-3.5"
              >
                <p className="font-montserrat text-xs font-bold uppercase tracking-[0.16em] text-[#FF7A5A]">
                  {row.day}
                </p>
                <ul className="mt-2 space-y-1.5">
                  {row.slots.map((slot) => (
                    <li
                      key={`${row.day}-${slot.time}-${slot.label}`}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="font-semibold text-white">{slot.label}</span>
                      <span className="shrink-0 tabular-nums text-white/65">{slot.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-white">
            <Image
              src={SCHEDULE_IMAGE}
              alt="Studio E weekly class schedule"
              width={2550}
              height={3300}
              className="h-auto w-full"
              sizes="(max-width: 640px) 100vw, 36rem"
            />
          </div>
        </div>
      </section>

      {/* 5. Testimonials with photos */}
      <section
        className="border-t border-white/10 bg-[#14100E] px-4 py-14 sm:px-6"
        aria-labelledby="testimonials-heading"
      >
        <div className="mx-auto max-w-xl">
          <h2
            id="testimonials-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            {COPY.testimonialsHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-base text-white/75">
            {COPY.testimonialsBody}
          </p>
          <div className="mt-8 space-y-5">
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={item.photo}
                    alt={`Studio E class energy — ${item.name}`}
                    fill
                    className="object-cover object-center"
                    sizes="(max-width: 640px) 100vw, 36rem"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14100E] via-[#14100E]/35 to-transparent" />
                </div>
                <div className="px-4 pb-5 pt-3">
                  <p className="text-sm leading-relaxed text-white/85">&ldquo;{item.quote}&rdquo;</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-montserrat text-sm font-black">{item.name}</p>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#FF7A5A]">
                      {item.outcome}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section
        className="border-t border-white/10 px-4 py-14 sm:px-6"
        aria-labelledby="faq-heading"
      >
        <div className="mx-auto max-w-xl">
          <h2
            id="faq-heading"
            className="mb-8 text-center font-montserrat text-3xl font-black sm:text-4xl"
          >
            {COPY.faqHeadline}
          </h2>
          <div className="divide-y divide-white/10 border-y border-white/10">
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
                      <span className="font-montserrat text-sm font-bold sm:text-base">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#FF3366] transition ${open ? "rotate-180" : ""}`}
                        aria-hidden
                      />
                    </button>
                  </h3>
                  {open ? (
                    <p className="pb-4 text-sm leading-relaxed text-white/75">{item.answer}</p>
                  ) : null}
                </div>
              )
            })}
          </div>

          {/* CTA #3 */}
          <div className="mt-10">
            {isExpired ? (
              <ClaimButton label={COPY.waitlistCta} onClick={() => scrollToId("waitlist")} />
            ) : (
              <ClaimButton
                label={COPY.primaryCta}
                onClick={() => claimPass("faq")}
                disabled={claimDisabled}
                loading={claiming}
              />
            )}
          </div>
        </div>
      </section>

      {/* 8. Final scarcity CTA */}
      <section className="border-t border-white/10 bg-gradient-to-br from-[#FF3366] via-[#8B1538] to-[#1C1410] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="font-montserrat text-[11px] font-bold uppercase tracking-[0.22em] text-white/80">
            {COPY.scarcityNote}
          </p>
          <h2 className="mt-3 font-montserrat text-3xl font-black tracking-tight sm:text-4xl">
            {COPY.finalHeadline}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-white/90">{COPY.finalBody}</p>
          {canCheckout ? (
            <div className="mt-6">
              <ReservationTimer remainingMs={remainingMs} status={status} />
            </div>
          ) : null}
          <div className="mt-8">
            {isExpired ? (
              <ClaimButton
                label={COPY.waitlistCta}
                onClick={() => scrollToId("waitlist")}
                variant="light"
              />
            ) : (
              <ClaimButton
                label={COPY.primaryCta}
                onClick={() => claimPass("final")}
                disabled={claimDisabled}
                loading={claiming}
                variant="light"
              />
            )}
          </div>
          <p className="mx-auto mt-4 max-w-sm text-xs text-white/75">{COPY.newMemberNote}</p>
        </div>
      </section>

      {/* Checkout — only while reservation is active */}
      {canCheckout ? (
        <section
          id="checkout"
          className="scroll-mt-6 border-t border-white/10 px-4 py-14 sm:px-6"
          aria-labelledby="checkout-heading"
        >
          <div className="mx-auto max-w-xl">
            <h2
              id="checkout-heading"
              className="text-center font-montserrat text-2xl font-black tracking-tight sm:text-3xl"
            >
              {COPY.checkoutHeadline}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-center text-base text-white/80">
              {COPY.checkoutHelper}
            </p>
            <p className="mx-auto mt-3 max-w-md text-center text-sm leading-relaxed text-white/60">
              {COPY.noRecurringNote}
            </p>
            <div className="mt-6">
              <ReservationTimer remainingMs={remainingMs} status={status} />
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/15 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              {checkoutSrc ? (
                <iframe
                  src={checkoutSrc}
                  title={`${DEAL.name} checkout`}
                  className="block min-h-[820px] w-full border-0 bg-white"
                  loading="lazy"
                  allow="payment *"
                />
              ) : (
                <div className="flex min-h-[240px] items-center justify-center text-sm text-stone-500">
                  Loading checkout…
                </div>
              )}
            </div>
            {checkoutSrc ? (
              <p className="mt-4 text-center text-sm text-white/65">
                If the form doesn&apos;t load,{" "}
                <a
                  href={checkoutSrc}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#FF3366] underline underline-offset-2"
                >
                  open checkout in a new tab
                </a>
                .
              </p>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* Expired waitlist */}
      {isExpired ? (
        <section
          id="waitlist"
          className="scroll-mt-6 border-t border-white/10 px-4 py-14 sm:px-6"
          aria-labelledby="waitlist-heading"
        >
          <div className="mx-auto max-w-md">
            <h2
              id="waitlist-heading"
              className="text-center font-montserrat text-2xl font-black tracking-tight sm:text-3xl"
            >
              {COPY.expiredHeadline}
            </h2>
            <p className="mx-auto mt-3 text-center text-base text-white/80">{COPY.expiredBody}</p>
            <p className="mx-auto mt-2 text-center text-sm text-white/60">{COPY.waitlistBody}</p>

            {waitlistState === "done" ? (
              <p className="mt-8 rounded-2xl border border-[#FF3366]/35 bg-white/5 px-4 py-5 text-center text-sm font-semibold text-white/90">
                {COPY.waitlistSuccess}
              </p>
            ) : (
              <form onSubmit={submitWaitlist} className="mt-8 space-y-3">
                <label className="block">
                  <span className="mb-1.5 block font-montserrat text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Name
                  </span>
                  <input
                    required
                    name="name"
                    value={waitlistName}
                    onChange={(e) => setWaitlistName(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-[#FF3366] placeholder:text-white/40 focus:ring-2"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-montserrat text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    name="email"
                    value={waitlistEmail}
                    onChange={(e) => setWaitlistEmail(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-[#FF3366] placeholder:text-white/40 focus:ring-2"
                    placeholder="you@email.com"
                    autoComplete="email"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block font-montserrat text-[11px] font-bold uppercase tracking-[0.16em] text-white/60">
                    Phone <span className="normal-case tracking-normal text-white/40">(optional)</span>
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={waitlistPhone}
                    onChange={(e) => setWaitlistPhone(e.target.value)}
                    className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none ring-[#FF3366] placeholder:text-white/40 focus:ring-2"
                    placeholder="(###) ###-####"
                    autoComplete="tel"
                  />
                </label>
                {waitlistError ? (
                  <p className="text-sm text-[#FF7A5A]">{waitlistError}</p>
                ) : null}
                <button
                  type="submit"
                  disabled={waitlistState === "submitting"}
                  className={ctaClass}
                >
                  {waitlistState === "submitting" ? "Joining…" : COPY.waitlistCta}
                </button>
              </form>
            )}
          </div>
        </section>
      ) : (
        <div id="waitlist" className="sr-only" aria-hidden />
      )}

      <footer className="px-4 py-8 text-center text-xs text-white/50 sm:px-6">
        <p className="font-montserrat font-bold text-white/70">{DEAL.venueName}</p>
        <p className="mt-1">
          {DEAL.addressLine}, {DEAL.cityLine}
        </p>
        <p className="mx-auto mt-3 max-w-sm leading-relaxed">{COPY.newMemberNote}</p>
        <p className="mt-2 leading-relaxed">{COPY.noRecurringNote}</p>
      </footer>

      {/* Sticky mobile CTA */}
      {!isExpired ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#1C1410]/95 p-3 backdrop-blur sm:hidden">
          {canCheckout ? (
            <p className="mb-2 text-center font-montserrat text-[10px] font-bold uppercase tracking-[0.16em] text-[#FF7A5A]">
              Reserved · {formatReservationClock(remainingMs)}
            </p>
          ) : null}
          <ClaimButton
            label={canCheckout ? COPY.checkoutCta : COPY.stickyCta}
            onClick={() => claimPass("sticky")}
            disabled={claimDisabled}
            loading={claiming}
          />
        </div>
      ) : (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#1C1410]/95 p-3 backdrop-blur sm:hidden">
          <ClaimButton label={COPY.waitlistCta} onClick={() => scrollToId("waitlist")} />
        </div>
      )}
    </div>
  )
}
