"use client"

import { usePathname } from "next/navigation"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"

const HIDE_CHROME_PATHS = [
  "/chicago-2-week-unlimited-pass",
  "/challenge",
  "/twerk-thursday",
  "/reggaeton",
  "/salsa-on-2",
  "/cumbia-wepa",
  "/merengue",
  "/chacha",
  "/afro-cuban-movement",
  "/posing",
  "/latin-morning-reset",
  "/weekend-salsa-bachata",
  "/class-confirmation",
  "/youth",
  "/grand-opening",
  "/grand-opening-deal",
  "/business-workshop",
  "/workshops",
  "/get-started",
  "/kc-weekender",
  "/kc-weekender-intensive",
  "/yoga-pilates",
  "/first-class-sign-in",
  "/special-workshops-chicago",
  "/black-friday-deal",
  "/instructor-lab",
  "/welcome-back",
  "/buy-one-gift-one",
  "/christmas-gift",
]

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const hideChrome = HIDE_CHROME_PATHS.some(
    (path) => pathname === path || pathname?.startsWith(`${path}/`)
  )

  if (hideChrome) {
    return <main className="flex-1">{children}</main>
  }

  return (
    <>
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  )
}
