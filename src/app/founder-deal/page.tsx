"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import Script from "next/script"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, MapPin, Shirt, Star, Users, Sparkles, Car, Timer } from "lucide-react"
import { getFeaturedTestimonials } from "@/lib/testimonials/testimonialUtils"
import { Testimonial } from "@/types/testimonial"
import useEmblaCarousel from 'embla-carousel-react'
import GoogleTag from "@/components/analytics/GoogleTag"
import OfferVideo from "@/components/OfferVideo"
import { SHARED_VIDEO_POSTER } from "@/lib/consolation-pass/config"

const FORM_EMBED_SRC = "https://api.leadconnectorhq.com/widget/form/OU2vv09aDBS3oIC9PB9j"
const FORM_IFRAME_ID = "inline-OU2vv09aDBS3oIC9PB9j"
const FIRST_CLASS_VIDEO =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Videos/Welcome_to_first_class.mp4"
const HERO_IMAGE =
  "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Vibes/DSC05892.jpg"
const CLASS_VALUE = 30
const RESERVE_CTA = "Reserve My Free Class"

const LOGISTICS = [
  { icon: MapPin, label: "2657 W Division Street, Chicago" },
  { icon: Timer, label: "Arrive 10 minutes early" },
  { icon: Shirt, label: "Wear comfortable clothes" },
  { icon: Users, label: "No partner required" },
  { icon: Sparkles, label: "Beginner-friendly" },
  { icon: Car, label: "Free parking on Washtenaw and Rockwell, and in the park" },
] as const

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

const VOUCHER_STORAGE_KEY = "studioe_founder_deal_vouchers"
/** How long before a revisit can lower the voucher count (ms). */
const VOUCHER_DECAY_MS = 6 * 60 * 60 * 1000

type VoucherState = {
  count: number
  updatedAt: number
}

function getVoucherCount(): number {
  if (typeof window === "undefined") return 6

  try {
    const raw = window.localStorage.getItem(VOUCHER_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as VoucherState
      if (
        typeof parsed?.count === "number" &&
        parsed.count >= 1 &&
        parsed.count <= 6 &&
        typeof parsed?.updatedAt === "number"
      ) {
        let count = Math.floor(parsed.count)
        let updatedAt = parsed.updatedAt
        const elapsed = Date.now() - updatedAt
        if (elapsed >= VOUCHER_DECAY_MS && count > 1) {
          const steps = Math.min(count - 1, Math.floor(elapsed / VOUCHER_DECAY_MS))
          count = Math.max(1, count - steps)
          updatedAt = Date.now()
          window.localStorage.setItem(
            VOUCHER_STORAGE_KEY,
            JSON.stringify({ count, updatedAt } satisfies VoucherState)
          )
        }
        return count
      }
    }
  } catch {
    /* ignore and seed a new value */
  }

  const count = Math.floor(Math.random() * 6) + 1
  try {
    window.localStorage.setItem(
      VOUCHER_STORAGE_KEY,
      JSON.stringify({ count, updatedAt: Date.now() } satisfies VoucherState)
    )
  } catch {
    /* ignore */
  }
  return count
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
  iframe.style.webkitOverflowScrolling = "touch"
}

export default function FounderDealPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [testimonialsLoading, setTestimonialsLoading] = useState(true)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [timeLeft, setTimeLeft] = useState(10 * 60)
  const [vouchersLeft, setVouchersLeft] = useState<number | null>(null)

  useEffect(() => {
    setVouchersLeft(getVoucherCount())
  }, [])

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on('select', () => {
        setSelectedIndex(emblaApi.selectedScrollSnap());
      });
    }
  }, [emblaApi]);

  useEffect(() => {
    const loadTestimonials = async () => {
      try {
        const featured = await getFeaturedTestimonials(6)
        setTestimonials(featured)
      } catch (error) {
        console.error("Error loading testimonials:", error)
      } finally {
        setTestimonialsLoading(false)
      }
    }
    
    loadTestimonials()
  }, [])

  useEffect(() => {
    if (timeLeft <= 0) return

    const countdown = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0))
    }, 1000)

    return () => clearInterval(countdown)
  }, [timeLeft])

  useEffect(() => {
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

  const scrollTo = (index: number) => {
    emblaApi && emblaApi.scrollTo(index);
  };

  const goReserve = (placement: string) => {
    if (typeof window !== "undefined") {
      window.dataLayer = window.dataLayer || []
      window.dataLayer.push({
        event: "founder_deal_reserve_click",
        placement,
        class_value: CLASS_VALUE,
        price_today: 0,
      })
    }
    document.getElementById("reserve")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0")
  const seconds = String(timeLeft % 60).padStart(2, "0")

  // Calculate redemption deadline (current date + 7 days)
  const redemptionDeadline = new Date()
  redemptionDeadline.setDate(redemptionDeadline.getDate() + 7)
  const deadlineFormatted = redemptionDeadline.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="min-h-screen bg-white">
      <GoogleTag />
      <div className="max-w-5xl mx-auto px-6 py-12 md:py-16">
        
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="relative mx-auto mb-8 aspect-[3/2] w-full max-w-2xl overflow-hidden rounded-2xl shadow-lg">
            <Image
              src={HERO_IMAGE}
              alt="A group of Studio E students celebrating together after class"
              fill
              priority
              sizes="(max-width: 672px) 100vw, 672px"
              className="object-cover"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-5 break-words">
            Reserve Your $30 First Dance Class{" "}
            <span className="text-[#FF3366]">Free</span>
          </h1>
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-gray-700 leading-relaxed break-words">
              Learn beginner-friendly Salsa, Bachata, or Cumbia in a welcoming Chicago community.
              No experience or partner required.
            </p>
            <p className="mt-3 text-base text-gray-600 leading-relaxed break-words">
              Your first class is free when you reserve your spot by the deadline.
              <span className="block mt-1 text-sm">
                Reserve by:{" "}
                <span className="font-semibold text-[#FF3366]">{deadlineFormatted}</span>
              </span>
            </p>
          </div>

          {/* Concrete value */}
          <div
            className="mx-auto mt-8 max-w-sm rounded-2xl border border-[#FF3366]/30 bg-[#FFF5F7] px-6 py-5"
            aria-label={`$${CLASS_VALUE} class value, today $0`}
          >
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8B1538]">
              ${CLASS_VALUE} class value
            </p>
            <div className="mt-2 flex items-baseline justify-center gap-3">
              <span className="text-3xl font-bold text-gray-400 line-through" aria-hidden>
                ${CLASS_VALUE}
              </span>
              <span className="text-3xl md:text-4xl font-black text-[#FF3366]">Today: $0</span>
            </div>
          </div>

          <div className="mx-auto mt-6 max-w-md">
            <button
              type="button"
              onClick={() => goReserve("hero")}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-[#FF3366] px-6 py-4 text-center text-base font-black uppercase tracking-wide text-white shadow-lg shadow-[#FF3366]/30 transition hover:bg-[#E02D5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3366] focus-visible:ring-offset-2 md:text-lg"
            >
              {RESERVE_CTA}
            </button>
            <p className="mt-3 text-xs leading-relaxed text-gray-500 break-words">
              I understand this is a reserved class spot, and I&apos;ll cancel or reschedule at
              least 24 hours ahead if needed.
            </p>
          </div>
        </div>

        {/* Scheduler + logistics */}
        <div id="reserve" className="mb-16 scroll-mt-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <div className="order-2 lg:order-1">
              <div className="founder-deal-form overflow-visible rounded-2xl border border-gray-200 bg-white shadow-md">
                <iframe
                  src={FORM_EMBED_SRC}
                  id={FORM_IFRAME_ID}
                  title="Reserve your free first class"
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="Founder-Deal-Page"
                  data-height="863"
                  data-layout-iframe-id={FORM_IFRAME_ID}
                  data-form-id="OU2vv09aDBS3oIC9PB9j"
                  className="block w-full min-h-[520px] border-0"
                  style={{ width: "100%", height: "100%", border: "none", borderRadius: "8px" }}
                />
              </div>
              <Script
                src="https://link.msgsndr.com/js/form_embed.js"
                strategy="afterInteractive"
                onLoad={initFormEmbed}
              />
              <p className="mt-3 text-center text-xs leading-relaxed text-gray-500">
                I understand this is a reserved class spot, and I&apos;ll cancel or reschedule at
                least 24 hours ahead if needed.
              </p>
            </div>

            <aside
              className="order-1 rounded-2xl border border-gray-200 bg-[#FAF8F6] p-5 lg:order-2 lg:sticky lg:top-6"
              aria-labelledby="logistics-heading"
            >
              <h2
                id="logistics-heading"
                className="text-lg font-bold text-gray-900"
              >
                Before you come
              </h2>
              <ul className="mt-4 space-y-3">
                {LOGISTICS.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-start gap-3 text-sm text-gray-700">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#FF3366]" aria-hidden />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <p className="mt-6 text-center text-sm text-gray-600">
            Can only make weekends?{" "}
            <Link
              href="/weekend-salsa-bachata"
              className="font-semibold text-[#FF3366] underline underline-offset-2"
            >
              Click here for our Saturday classes →
            </Link>
          </p>
        </div>

        {/* Welcome / first-class logistics video */}
        <div className="mb-16 mx-auto max-w-4xl">
          <h2 className="mb-6 text-center text-2xl font-bold text-gray-900 md:text-3xl">
            Your journey starts here
          </h2>
          <OfferVideo
            src={FIRST_CLASS_VIDEO}
            poster={SHARED_VIDEO_POSTER}
            title="Welcome to your first Studio E class"
          />
        </div>

        {/* Urgency Section */}
        <Card className="border-2 border-red-500 shadow-xl mb-16">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-7 h-7 text-red-500" />
              <h3 className="text-2xl md:text-3xl font-bold text-red-600 break-words">
                Only {vouchersLeft ?? "—"} voucher{vouchersLeft === 1 ? "" : "s"} left over the next
                2 weeks to come in and try a FREE class on us
              </h3>
            </div>
            <p className="text-gray-700 text-lg mb-6">
              Claim your spot before these vouchers are gone.
            </p>
            <div className="inline-flex items-center justify-center rounded-xl bg-red-50 border border-red-200 px-8 py-4">
              <span className="text-sm font-semibold uppercase tracking-wide text-red-500 mr-3">Time left</span>
              <span className="text-3xl md:text-4xl font-black text-red-600 tabular-nums">
                {minutes}:{seconds}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Proof Section */}
        <div className="text-center mb-16">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 break-words">
            We've helped <span className="text-[#FF3366]">1,000+</span> students across the nation learn social dancing
          </h3>
        </div>

        {/* Testimonials Carousel */}
        <div className="mb-16">
          
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonialsLoading ? (
                <div className="flex-[0_0_100%] min-w-0">
                  <div className="text-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#FF3366] mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading testimonials...</p>
                  </div>
                </div>
              ) : (
                testimonials.map((testimonial, index) => (
                  <div key={testimonial.id} className="flex-[0_0_100%] min-w-0 px-4">
                    <Card className="h-full">
                      <CardContent className="p-8 text-center">
                        <div className="flex justify-center mb-6">
                          {testimonial.image_url && testimonial.image_url !== "/placeholder.svg" ? (
                            <Image
                              src={testimonial.image_url}
                              alt={testimonial.name}
                              width={80}
                              height={80}
                              className="rounded-full object-cover"
                              unoptimized
                            />
                          ) : (
                            <div className="w-20 h-20 bg-gradient-to-r from-[#FF3366] to-[#9933CC] rounded-full flex items-center justify-center text-white text-2xl font-bold">
                              {testimonial.name.charAt(0)}
                            </div>
                          )}
                        </div>
                        
                        <h4 className="font-bold text-xl text-gray-900 mb-2">{testimonial.name}</h4>
                        <p className="text-sm font-medium text-[#FF3366] mb-4">
                          {testimonial.style} Student
                        </p>
                        
                        <p className="text-gray-800 font-medium text-lg leading-relaxed mb-6">
                          "{testimonial.quote}"
                        </p>
                        
                        <div className="flex justify-center space-x-1">
                          {[...Array(testimonial.rating || 5)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                ))
              )}
            </div>
          </div>
          
          {/* Carousel Dots */}
          {!testimonialsLoading && testimonials.length > 0 && (
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollTo(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === selectedIndex ? 'bg-[#FF3366]' : 'bg-gray-300'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
