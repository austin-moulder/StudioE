import type { Metadata } from "next"
import Script from "next/script"
import GoogleTag from "@/components/analytics/GoogleTag"
import BusinessWorkshopClient from "./BusinessWorkshopClient"
import { EVENT, FLYER, META_PIXEL_ID } from "@/lib/business-workshop/config"

export const metadata: Metadata = {
  title: "Business Growth Lab | Studio E Workshop",
  description:
    "Free 60-minute Business Growth Lab with Austin Moulder. Learn to incorporate a business, build a killer offer, stack social proof, run scalable marketing, and drive sales. Tuesday, Dec 15, 6–7 PM at WEPA Mercado, Chicago.",
  openGraph: {
    title: "Business Growth Lab — Studio E",
    description:
      "Tuesday, December 15 · 6:00–7:00 PM at WEPA Mercado. Free workshop for professionals, students, MBAs, and founders.",
    url: "https://www.joinstudioe.com/business-workshop",
    type: "website",
    images: [
      {
        url: FLYER,
        width: 1080,
        height: 1080,
        alt: "Business Growth Lab workshop flyer — December 15 at WEPA Mercado",
      },
    ],
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function BusinessWorkshopPage() {
  return (
    <>
      <GoogleTag />
      <Script id="meta-pixel-business-workshop" strategy="afterInteractive">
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
      <BusinessWorkshopClient />
      <p className="sr-only">
        {EVENT.name} at {EVENT.venueName}, {EVENT.addressLine}. {EVENT.dateLabel},{" "}
        {EVENT.timeLabel}.
      </p>
    </>
  )
}
