import type { Metadata } from "next"
import Script from "next/script"
import GoogleTag from "@/components/analytics/GoogleTag"
import { DEAL, META_PIXEL_ID, PHOTOS } from "@/lib/special-offer/config"
import SpecialOfferClient from "./SpecialOfferClient"

export const metadata: Metadata = {
  title: "Partner Event Pass | 2 Weeks Unlimited for $49 | Studio E",
  description:
    "Exclusive $49 Partner Event Pass for people who attended a Studio E partnered event: two weeks of unlimited classes for new students. One-time payment — no automatic recurring charge.",
  openGraph: {
    title: "You unlocked Studio E’s Partner Event Pass — $49",
    description:
      "Private rate for partnered-event attendees. Two weeks unlimited for $49. New students only. No automatic membership.",
    url: "https://www.joinstudioe.com/special-offer",
    type: "website",
    images: [{ url: PHOTOS[0], alt: "Studio E dancers together" }],
  },
  robots: { index: false, follow: false },
}

export default function SpecialOfferPage() {
  return (
    <>
      <GoogleTag />
      <Script id="meta-pixel-special-offer" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
      <SpecialOfferClient />
      <p className="sr-only">
        {DEAL.name} at {DEAL.venueName}, {DEAL.addressLine}, {DEAL.cityLine}. ${DEAL.price} for{" "}
        {DEAL.durationDays} days of unlimited classes for new students who attended a partnered
        event. One-time payment. No automatic recurring charge.
      </p>
    </>
  )
}
