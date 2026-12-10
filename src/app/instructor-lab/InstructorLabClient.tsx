"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import Script from "next/script"
import {
  ArrowRight,
  Check,
  ChevronDown,
  Clock,
  MapPin,
  ShieldCheck,
  Users,
  X,
} from "lucide-react"

const FORM_URL = "https://api.leadconnectorhq.com/widget/form/GxAgj06fJQPDRveEtOwz"
const FORM_ID = "GxAgj06fJQPDRveEtOwz"
const FORM_IFRAME_ID = `inline-${FORM_ID}`

const PRIMARY_CTA = "Apply for the next Instructor Lab cohort."
const DEPOSIT = 699
const SPOTS_STORAGE_KEY = "studioe_instructor_lab_spots_left_v1"
const SPOTS_CAPACITY = 20
const SPOTS_MIN = 5
const SPOTS_MAX = 11

/** Next calendar month, e.g. "January 2027" — rolls forward automatically. */
function getNextCohortStartLabel(now = new Date()): string {
  const start = new Date(now.getFullYear(), now.getMonth() + 1, 1)
  return start.toLocaleDateString("en-US", { month: "long", year: "numeric" })
}

function getSpotsLeft(): number {
  if (typeof window === "undefined") return 8
  try {
    const raw = window.localStorage.getItem(SPOTS_STORAGE_KEY)
    if (raw) {
      const n = Number(raw)
      if (Number.isInteger(n) && n >= SPOTS_MIN && n <= SPOTS_MAX) return n
    }
  } catch {
    /* ignore */
  }
  const count = Math.floor(Math.random() * (SPOTS_MAX - SPOTS_MIN + 1)) + SPOTS_MIN
  try {
    window.localStorage.setItem(SPOTS_STORAGE_KEY, String(count))
  } catch {
    /* ignore */
  }
  return count
}

const VIBES =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes" as const

const PHOTOS = [
  {
    src: `${VIBES}/Wide_group.jpg`,
    alt: "Studio E group class on the dance floor",
  },
  {
    src: `${VIBES}/DSC05366.jpg`,
    alt: "High-energy Latin dance instruction at Studio E",
  },
  {
    src: `${VIBES}/DSC05448.jpg`,
    alt: "Dancers smiling and connecting at Studio E",
  },
  {
    src: `${VIBES}/IMG_1101.JPG`,
    alt: "Instructor leading a Studio E class",
  },
  {
    src: `${VIBES}/DSC05837.jpg`,
    alt: "Class atmosphere at Studio E Chicago",
  },
  {
    src: `${VIBES}/DSC05316.jpg`,
    alt: "Partnerwork and teaching practice at Studio E",
  },
] as const

const COHORT_1 = {
  headline: "Cohort 1 results",
  stats: [
    { value: "30", label: "Applicants in cycle 1" },
    { value: "5", label: "Instructors passed" },
    { value: "5", label: "Actively teaching at Studio E" },
  ],
  testimonial: {
    quote:
      "I have never seen a program develop students so fast into seasoned instructors. I didn't realize I'd go from a non-social dancer into confidently teaching salsa, bachata, and cumbia in just a few weeks. It's thanks to the care of the team and the rigor of the Studio E Method. Now I've got a lifelong skill and a great side hustle that serves the community. I can't recommend this enough.",
    attribution: "Cohort 1 graduate · Studio E instructor",
  },
} as const

function PhotoStrip({
  photos,
  className = "",
}: {
  photos: readonly { src: string; alt: string }[]
  className?: string
}) {
  return (
    <div className={`grid grid-cols-3 gap-2 sm:gap-3 ${className}`}>
      {photos.map((photo) => (
        <div
          key={photo.src}
          className="relative aspect-[3/4] overflow-hidden rounded-xl bg-stone-900 sm:rounded-2xl"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 33vw, 280px"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  )
}

type IFrameResizeWindow = Window & {
  iFrameResize?: (options: Record<string, unknown>, target: HTMLIFrameElement) => void
}

function initFormEmbed() {
  const iframe = document.getElementById(FORM_IFRAME_ID) as HTMLIFrameElement | null
  if (!iframe) return false
  if (iframe.getAttribute("data-iframe-resizer-initialized") === "true") return true

  const { iFrameResize } = window as IFrameResizeWindow
  if (typeof iFrameResize !== "function") return false

  const isMobile = window.matchMedia("(max-width: 768px)").matches

  iFrameResize(
    {
      autoResize: true,
      scrolling: false,
      checkOrigin: false,
      heightCalculationMethod: "max",
      minHeight: isMobile ? 520 : 700,
    },
    iframe
  )

  return true
}

function enableFormEmbedScrollFallback() {
  const iframe = document.getElementById(FORM_IFRAME_ID) as HTMLIFrameElement | null
  if (!iframe || iframe.getAttribute("data-iframe-resizer-initialized") === "true") return

  iframe.setAttribute("scrolling", "yes")
  iframe.style.minHeight = "70vh"
  iframe.style.overflow = "auto"
}

const QUALIFICATIONS = [
  {
    title: "Already dance Salsa, Bachata, or Cumbia",
    body: "This lab builds instructors, not first-time dancers.",
    fallback: true,
  },
  {
    title: "Can attend 3 hours weekly for 4 weeks",
    body: "In person at Studio E. Weekly schedule is finalized with the accepted cohort.",
    fallback: false,
  },
  {
    title: "Wants to teach — not just take classes",
    body: "You’re here to lead, demo-teach, and grow into an instructor role.",
    fallback: false,
  },
  {
    title: "Will complete the trial instruction period",
    body: "After the lab: 6 weeks teaching at least 3 classes per week to earn your deposit back.",
    fallback: false,
  },
] as const

const NOT_FOR_YOU = [
  "You don’t already dance Salsa, Bachata, or Cumbia — start with a free first class instead.",
  "You only want more social classes with no teaching responsibility.",
  "You can’t commit 3 hours per week for 4 weeks.",
  "You’re looking for a casual workshop, not a selective instructor pathway.",
  "You’re not ready to complete the trial instruction period after the lab.",
] as const

const OVERVIEW = [
  {
    title: "4 weeks",
    body: "A focused instructor pathway — not an open-ended class series.",
  },
  {
    title: "3 hours per week",
    body: "12 hours of lab training total, plus a founder private and unlimited Studio E classes.",
  },
  {
    title: "Hands-on teaching",
    body: "Practice, supervised demo teaching, and evaluation with real Studio E students.",
  },
  {
    title: "Instructor pathway",
    body: "Successful participants may earn a place on the paid Studio E instructor team.",
  },
] as const

const EXTRA_BENEFITS = [
  {
    title: "Retake coverage",
    body: "One $699 deposit covers retaking the Instructor Lab up to 3 times.",
  },
  {
    title: "Unlimited class access",
    body: "All Instructor Lab participants get unlimited access to Studio E classes.",
  },
] as const

const LEARN = [
  {
    title: "Studio E teaching fundamentals",
    body: "How we teach Salsa, Bachata, and Cumbia — the method, the sequencing, and the standards.",
  },
  {
    title: "Teaching presence & classroom control",
    body: "Voice, pacing, energy, and how to hold a room so students feel clear and supported.",
  },
  {
    title: "Supervised practice & demo teaching",
    body: "Teach under coaching, get feedback, and build real confidence in front of students.",
  },
  {
    title: "Student experience, retention & re-enrollment",
    body: "What makes students feel successful — and want to keep coming back.",
  },
  {
    title: "Content & basic student attraction",
    body: "How instructors support growth through clear communication and simple content habits.",
  },
  {
    title: "Final evaluation & pathway discussion",
    body: "A clear look at where you stand and how the Studio E instructor pathway works from here.",
  },
] as const

const PATHWAY = [
  {
    title: "Apply",
    body: "Submit the application and include your general weekly availability. Weekly schedule is finalized with the accepted cohort.",
  },
  {
    title: "Interview",
    body: "A short call to confirm fit, commitment, and whether this pathway is right for you.",
  },
  {
    title: "Train for 4 weeks",
    body: "Show up for 3 hours per week. Learn the method, demo-teach, and get evaluated.",
  },
  {
    title: "Trial instruction & team consideration",
    body: "After the lab, complete the trial instruction period. Successful participants may join the paid Studio E instructor team.",
  },
] as const

const DEPOSIT_REQUIREMENTS = [
  "Attend at least 3 of the 4 weekly sessions (no more than 1 absence).",
  "Respect and use ONLY Studio E’s proprietary curriculum at Studio E (you agree not to use this method at any other studio or program).",
  "Complete your demo-teaching expectations and pursue the instructor route with Studio E.",
  "After the 4 weeks, complete a 6-week trial instruction period teaching at least 3 classes per week (typically one night a week on a 3-hour block).",
] as const

const FAQS = [
  {
    question: "When does the cohort meet?",
    answer:
      "There is no fixed day locked on this page. Weekly schedule is finalized with the accepted cohort. Include your availability in the application so we can choose a schedule that works for the selected group.",
  },
  {
    question: "How much time do I need to commit?",
    answer:
      "3 hours per week for 4 weeks (12 hours of lab training), plus a founder private and access to live Studio E classes. You’ll also have demo-teaching and attendance expectations during the program.",
  },
  {
    question: "Who is this for?",
    answer:
      "Existing Salsa, Bachata, or Cumbia dancers who want to teach and lead — especially people connected to the Puerto Rican and broader Latin dance community in Chicago — who can commit at least 3 hours per week for 4 weeks in person.",
  },
  {
    question: "Do I need prior teaching experience?",
    answer:
      "No. You need solid dance experience in Salsa, Bachata, or Cumbia and a real desire to lead. We’ll train you on the Studio E method.",
  },
  {
    question: "Is this a paid job?",
    answer:
      "The Instructor Lab is a selective training pathway. After you complete the 4-week lab, earn your evaluation, and finish the 6-week trial instruction period, successful participants may join the paid Studio E instructor team.",
  },
  {
    question: "When do I get my $699 deposit back?",
    answer:
      "Your deposit is refunded after you complete the 4-week lab (meeting attendance), then finish 6 weeks of instructing at least 3 classes per week (typically one night a week on a 3-hour block). The trial instruction period starts after the 4 weeks of training.",
  },
  {
    question: "What’s included beyond the weekly lab?",
    answer:
      "A private lesson with the founder of Studio E (a $150 value), plus unlimited access to Studio E classes for all Instructor Lab participants. One deposit also covers retaking the lab up to 3 times.",
  },
  {
    question: "Can I retake the Instructor Lab?",
    answer:
      "Yes. Your single $699 refundable deposit covers retaking the Instructor Lab up to 3 times if you need another run to complete the pathway.",
  },
  {
    question: "Can I teach at other studios using this method?",
    answer:
      "No. By joining the Instructor Lab, you agree not to use Studio E’s proprietary curriculum at any other studio or program.",
  },
] as const

function ApplyButton({
  className = "",
  variant = "primary",
  placement,
}: {
  className?: string
  variant?: "primary" | "outline"
  placement: string
}) {
  const base =
    variant === "primary"
      ? "bg-[#FF3366] text-white hover:bg-[#E02D5A] shadow-lg shadow-[#FF3366]/25"
      : "border-2 border-white bg-transparent text-white hover:bg-white hover:text-[#8B1538]"

  return (
    <a
      href="#apply"
      onClick={() => {
        if (typeof window !== "undefined") {
          window.dataLayer = window.dataLayer || []
          window.dataLayer.push({
            event: "instructor_lab_apply_click",
            placement,
            program: "4_week_instructor_lab",
          })
        }
      }}
      className={`inline-flex w-full max-w-md items-center justify-center rounded-2xl px-6 py-4 text-center font-montserrat text-sm font-black uppercase tracking-wide transition sm:text-base ${base} ${className}`}
    >
      {PRIMARY_CTA}
      <ArrowRight className="ml-2 h-5 w-5 shrink-0" aria-hidden />
    </a>
  )
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

export default function InstructorLabClient() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0)
  const [spotsLeft, setSpotsLeft] = useState<number | null>(null)
  const [cohortStartLabel] = useState(() => getNextCohortStartLabel())

  useEffect(() => {
    setSpotsLeft(getSpotsLeft())

    window.dataLayer = window.dataLayer || []
    window.dataLayer.push({
      event: "ViewContent",
      content_name: "4-Week Instructor Lab",
      content_category: "instructor_pathway",
    })

    let attempts = 0
    const maxAttempts = 50
    let interval: ReturnType<typeof setInterval> | null = null

    const tryInit = () => {
      attempts += 1
      if (initFormEmbed()) {
        if (interval) clearInterval(interval)
        return
      }
      if (attempts >= maxAttempts) {
        enableFormEmbedScrollFallback()
        if (interval) clearInterval(interval)
      }
    }

    interval = setInterval(tryInit, 200)
    tryInit()
    const onResize = () => initFormEmbed()
    window.addEventListener("resize", onResize)

    return () => {
      if (interval) clearInterval(interval)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <div className="min-h-screen scroll-smooth bg-[#0B0B0F] pb-24 text-white antialiased sm:pb-0">
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />

      {/* Sticky header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B0B0F]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <p className="font-montserrat text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF7A5A] sm:text-xs">
            4-Week Instructor Lab · Chicago
          </p>
          <a
            href="#apply"
            className="rounded-xl bg-[#FF3366] px-3 py-2 font-montserrat text-[10px] font-black uppercase tracking-wide text-white sm:px-4 sm:text-xs"
          >
            Apply Now
          </a>
        </div>
      </header>

      {/* 1. Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40"
          style={{
            backgroundImage:
              "url(https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes/DSC05892.jpg)",
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0F]/55 via-[#0B0B0F]/85 to-[#0B0B0F]" />

        <div className="relative mx-auto max-w-3xl px-4 pb-14 pt-10 sm:px-6 sm:pb-16 sm:pt-14">
          <p className="text-center font-montserrat text-[11px] font-bold uppercase tracking-[0.28em] text-[#FF7A5A]">
            Selective instructor pathway · Humboldt Park
          </p>
          <h1 className="mt-4 text-center font-montserrat text-[1.7rem] font-black leading-[1.1] tracking-tight sm:text-4xl md:text-5xl">
            Become a Studio E Latin Dance Instructor
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-white/85 sm:text-base">
            A selective 4-week Instructor Lab for Salsa, Bachata, and Cumbia dancers who want to
            teach, lead, and be considered for the paid Studio E instructor team.
          </p>

          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#FF3366]/35 bg-[#FF3366]/10 px-5 py-4 text-center">
            <p className="font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF7A5A]">
              Commitment
            </p>
            <p className="mt-1 font-montserrat text-3xl font-black text-white sm:text-4xl">
              ${DEPOSIT}{" "}
              <span className="text-lg font-bold text-white/85 sm:text-xl">refundable deposit</span>
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/70">
              One deposit covers retaking the lab up to 3 times · Unlimited Studio E classes included
            </p>
          </div>

          <div className="mx-auto mt-5 flex max-w-md flex-col items-center gap-2 text-center">
            {spotsLeft !== null ? (
              <p className="font-montserrat text-sm font-bold text-[#FFD166]">
                Only {spotsLeft} of {SPOTS_CAPACITY} spots left
              </p>
            ) : null}
            <p className="text-sm text-white/80">
              Next cohort starts{" "}
              <span className="font-semibold text-white">{cohortStartLabel}</span>
            </p>
          </div>

          <div className="mx-auto mt-6 flex max-w-md justify-center">
            <ApplyButton placement="hero" />
          </div>
          <p className="mx-auto mt-3 max-w-md text-center text-xs text-white/55">
            Apply Now · Weekly schedule finalized with accepted applicants.
          </p>
          <p className="mx-auto mt-4 flex items-center justify-center gap-1.5 text-sm text-white/70">
            <MapPin className="h-4 w-4 text-[#FF3366]" aria-hidden />
            Studio E · 2657 W Division St, Chicago
          </p>
        </div>
      </section>

      {/* 2. Qualification block */}
      <section
        className="border-t border-white/10 px-4 py-14 sm:px-6"
        aria-labelledby="qualify-heading"
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-center font-montserrat text-[11px] font-bold uppercase tracking-[0.22em] text-[#FF7A5A]">
            Before you apply
          </p>
          <h2
            id="qualify-heading"
            className="mt-2 text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            You should apply if you…
          </h2>
          <ul className="mt-8 space-y-3">
            {QUALIFICATIONS.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-4"
              >
                <div className="flex gap-3">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" aria-hidden />
                  <div>
                    <p className="font-montserrat text-sm font-black text-white sm:text-base">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/75">{item.body}</p>
                    {item.fallback ? (
                      <p className="mt-2 text-sm text-white/70">
                        Don&apos;t dance yet?{" "}
                        <Link
                          href="/founder-deal"
                          className="font-semibold text-[#FF7A5A] underline underline-offset-2 hover:text-[#FFD166]"
                        >
                          Reserve your first class free
                        </Link>{" "}
                        first, then come back when you&apos;re ready to teach.
                      </p>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-10 flex max-w-md justify-center">
            <ApplyButton placement="qualify" />
          </div>
        </div>
      </section>

      {/* 3. Cohort 1 proof */}
      <section
        className="border-y border-white/10 bg-[#121018] px-4 py-12 sm:px-6 sm:py-14"
        aria-labelledby="cohort-heading"
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-center font-montserrat text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFD166]">
            From the first cohort
          </p>
          <h2
            id="cohort-heading"
            className="mt-2 text-center font-montserrat text-2xl font-black tracking-tight sm:text-3xl"
          >
            {COHORT_1.headline}
          </h2>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {COHORT_1.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-black/30 px-2 py-5 text-center sm:px-4"
              >
                <p className="font-montserrat text-3xl font-black text-[#FF7A5A] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-[10px] font-semibold leading-snug text-white/65 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <blockquote className="mx-auto mt-10 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-6 sm:px-8 sm:py-8">
            <p className="text-sm leading-relaxed text-white/90 sm:text-base">
              &ldquo;{COHORT_1.testimonial.quote}&rdquo;
            </p>
            <footer className="mt-4 font-montserrat text-xs font-bold uppercase tracking-[0.14em] text-[#FFD166]">
              — {COHORT_1.testimonial.attribution}
            </footer>
          </blockquote>

          <div className="mt-10">
            <PhotoStrip photos={PHOTOS.slice(0, 3)} />
          </div>
        </div>
      </section>

      {/* 5. 4-week overview */}
      <section className="px-4 py-14 sm:px-6" aria-labelledby="overview-heading">
        <div className="mx-auto max-w-3xl">
          <h2
            id="overview-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            The 4-week commitment
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-base text-white/70">
            Hands-on training, teaching practice, and evaluation — built for people who want to
            instruct, not just dance.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {OVERVIEW.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >
                <h3 className="font-montserrat text-lg font-black text-[#FF7A5A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">{item.body}</p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-xl text-center text-sm text-white/55">
            Weekly schedule is finalized with the accepted cohort. Include your availability in the
            application.
          </p>
          <div className="mt-10">
            <PhotoStrip photos={PHOTOS.slice(3, 6)} />
          </div>
        </div>
      </section>

      {/* 6. What they will learn */}
      <section
        className="border-y border-white/10 bg-[#121018] px-4 py-14 sm:px-6"
        aria-labelledby="learn-heading"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="learn-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            What you’ll learn
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-base text-white/70">
            Salsa, Bachata, and Cumbia — taught the Studio E way.
          </p>
          <ol className="mt-10 space-y-4">
            {LEARN.map((item, i) => (
              <li key={item.title} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF3366] font-montserrat text-sm font-black">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-montserrat text-base font-black sm:text-lg">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Hands-on practice */}
      <section className="px-4 py-14 sm:px-6" aria-labelledby="practice-heading">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="practice-heading"
            className="font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            Practice with real students. Get evaluated.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/75">
            This is not lecture-only. You’ll demo-teach under supervision, receive coaching, and
            finish with a clear evaluation of your readiness for the Studio E instructor pathway.
          </p>
          <ul className="mx-auto mt-8 max-w-lg space-y-3 text-left">
            {[
              "Supervised demo teaching with Studio E students",
              "Live feedback on presence, clarity, and classroom control",
              "Attendance and teaching expectations for the full 4 weeks",
              "Final evaluation and instructor pathway discussion",
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm text-white/85">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD166]" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mx-auto mt-10 flex max-w-md justify-center">
            <ApplyButton placement="practice" />
          </div>
        </div>
      </section>

      {/* Visual break — teaching floor */}
      <section className="border-y border-white/10 bg-[#121018] px-4 py-8 sm:px-6" aria-label="Studio E class photos">
        <div className="mx-auto grid max-w-5xl gap-3 sm:grid-cols-2">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-900">
            <Image
              src={PHOTOS[0].src}
              alt={PHOTOS[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-stone-900">
            <Image
              src={PHOTOS[1].src}
              alt={PHOTOS[1].alt}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 50vw"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 8. Pathway */}
      <section
        className="px-4 py-14 sm:px-6"
        aria-labelledby="pathway-heading"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="pathway-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            How the instructor pathway works
          </h2>
          <ol className="mt-10 space-y-5">
            {PATHWAY.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FF3366] font-montserrat text-sm font-black">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-montserrat text-lg font-black">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Deposit */}
      <section className="px-4 py-14 sm:px-6" aria-labelledby="deposit-heading">
        <div className="mx-auto max-w-3xl">
          <h2
            id="deposit-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            Deposit & commitment
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-base text-white/70">
            A refundable deposit that filters for serious applicants.
          </p>

          <div className="mx-auto mt-10 max-w-xl overflow-hidden rounded-2xl border border-[#FF3366]/30 bg-[#121018]">
            <div className="border-b border-white/10 px-6 py-8 text-center">
              <p className="font-montserrat text-[10px] font-bold uppercase tracking-[0.2em] text-[#FF7A5A]">
                Investment
              </p>
              <p className="mt-3 font-montserrat text-2xl font-bold text-white/35 line-through">
                $2,649
              </p>
              <p className="mt-1 font-montserrat text-5xl font-black text-[#FF3366]">${DEPOSIT}</p>
              <p className="mt-2 text-sm font-semibold text-white/80">Refundable deposit</p>
              <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-white/55">
                Each lab session is typically a $500 28-day challenge we run for our students—$2,499
                in training value—plus a private lesson with the Studio E founder valued at $150.
                Your commitment is a ${DEPOSIT} refundable deposit.
              </p>
            </div>

            <div className="space-y-5 px-6 py-7">
              <div className="grid gap-3 sm:grid-cols-2">
                {EXTRA_BENEFITS.map((benefit) => (
                  <div
                    key={benefit.title}
                    className="rounded-xl border border-[#FFD166]/25 bg-[#FFD166]/10 px-4 py-3"
                  >
                    <p className="font-montserrat text-xs font-black uppercase tracking-wide text-[#FFD166]">
                      {benefit.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-white/85">{benefit.body}</p>
                  </div>
                ))}
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-montserrat text-sm font-black">
                  <ShieldCheck className="h-4 w-4 text-[#FF3366]" aria-hidden />
                  To get your deposit back
                </h3>
                <ul className="mt-3 space-y-2">
                  {DEPOSIT_REQUIREMENTS.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-white/75">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#FFD166]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100/90">
                Complete the 4-week lab, meet attendance, and finish 6 weeks of instructing at least
                3 classes per week. Studio E then refunds your full ${DEPOSIT} deposit.
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/65">
                If you decide not to pursue the instructor route, miss more than one session, or
                don’t complete the trial instruction period, you forfeit the deposit. This keeps the
                cohort full of serious applicants.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Who should not apply */}
      <section
        className="border-y border-white/10 bg-[#121018] px-4 py-14 sm:px-6"
        aria-labelledby="not-for-heading"
      >
        <div className="mx-auto max-w-3xl">
          <h2
            id="not-for-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            Who should not apply
          </h2>
          <ul className="mt-8 space-y-3">
            {NOT_FOR_YOU.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4"
              >
                <X className="mt-0.5 h-5 w-5 shrink-0 text-[#FF3366]" aria-hidden />
                <span className="text-sm leading-relaxed text-white/80">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 11. FAQ */}
      <section className="px-4 py-14 sm:px-6" aria-labelledby="faq-heading">
        <div className="mx-auto max-w-2xl">
          <h2
            id="faq-heading"
            className="text-center font-montserrat text-3xl font-black tracking-tight sm:text-4xl"
          >
            FAQ
          </h2>
          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {FAQS.map((faq, i) => {
              const open = expandedFaq === i
              return (
                <li key={faq.question}>
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 py-4 text-left"
                    aria-expanded={open}
                    onClick={() => setExpandedFaq(open ? null : i)}
                  >
                    <span className="font-montserrat text-sm font-bold sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#FF7A5A] transition ${open ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </button>
                  {open ? (
                    <p className="pb-4 text-sm leading-relaxed text-white/70">{faq.answer}</p>
                  ) : null}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* 12. Final CTA + form */}
      <section className="bg-gradient-to-b from-[#FF3366] via-[#8B1538] to-[#0B0B0F] px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-xl text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-black/20 px-3 py-1 font-montserrat text-[10px] font-bold uppercase tracking-[0.16em]">
            <Users className="h-3.5 w-3.5" aria-hidden />
            {spotsLeft !== null
              ? `${spotsLeft} of ${SPOTS_CAPACITY} spots left · Starts ${cohortStartLabel}`
              : `Cap of ${SPOTS_CAPACITY} · Starts ${cohortStartLabel}`}
          </p>
          <h2 className="mt-4 font-montserrat text-3xl font-black tracking-tight sm:text-4xl">
            Ready to lead at Studio E?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-base text-white/90">
            ${DEPOSIT} refundable deposit. 4 weeks. 3 hours per week. Chicago, in person. Unlimited
            class access included.
          </p>
          <div className="mx-auto mt-8 flex max-w-md justify-center">
            <ApplyButton placement="final" variant="outline" />
          </div>
          <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-white/70">
            <Clock className="h-3.5 w-3.5" aria-hidden />
            Next cohort starts {cohortStartLabel}
          </p>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-white px-4 py-14 text-stone-900 sm:px-6 md:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8 text-center">
            <h2 className="font-montserrat text-2xl font-black tracking-tight sm:text-3xl">
              {PRIMARY_CTA}
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm font-semibold text-[#FF3366]">
              ${DEPOSIT} refundable deposit
              {spotsLeft !== null
                ? ` · ${spotsLeft} of ${SPOTS_CAPACITY} spots left`
                : ""}{" "}
              · Starts {cohortStartLabel}
            </p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-stone-600">
              Submit the short application below. Include your general weekly availability — there
              is no predetermined day locked yet. Weekly schedule is finalized with the accepted
              cohort.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-stone-200 bg-[#FAF8F6] p-2 shadow-sm md:p-4">
            <iframe
              src={FORM_URL}
              id={FORM_IFRAME_ID}
              data-layout='{"id":"INLINE"}'
              data-trigger-type="alwaysShow"
              data-trigger-value=""
              data-activation-type="alwaysActivated"
              data-activation-value=""
              data-deactivation-type="neverDeactivate"
              data-deactivation-value=""
              data-form-name="4-Week Instructor Lab Application"
              data-height="700"
              data-layout-iframe-id={FORM_IFRAME_ID}
              data-form-id={FORM_ID}
              title="Apply for the next Instructor Lab cohort"
              className="w-full border-none"
              style={{ minHeight: "700px", width: "100%" }}
            />
          </div>

          <p className="mt-4 text-center text-sm text-stone-500">
            Prefer a new tab?{" "}
            <a
              href={FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#FF3366] underline underline-offset-2"
            >
              Open the application form
            </a>
            .
          </p>
        </div>
      </section>

      {/* Mobile sticky CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0B0B0F]/96 p-3 backdrop-blur sm:hidden">
        <ApplyButton placement="sticky_mobile" className="!max-w-none" />
      </div>
    </div>
  )
}
