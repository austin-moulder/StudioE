import type { Metadata } from "next"
import Script from "next/script"
import { Suspense } from "react"
import GoogleTag from "@/components/analytics/GoogleTag"
import { COPY, META_PIXEL_ID, PHOTOS, STUDIO } from "@/lib/buy-one-gift-one/config"
import BuyOneGiftOneClient from "./BuyOneGiftOneClient"

export const metadata: Metadata = {
  title: "Buy One, Gift One | 28 Days of Dance",
  description:
    "Buy a Studio E Bronze or Gold membership and gift someone you love 28 days of Latin dance. One recipient. Their month does not renew. Offer ends February 14 at 11:59pm.",
  openGraph: {
    title: "Give Someone You Love 28 Days of Dance",
    description: COPY.subheadline,
    url: "https://www.joinstudioe.com/buy-one-gift-one",
    type: "website",
    images: [{ url: PHOTOS.hero.src, alt: PHOTOS.hero.alt }],
  },
  robots: { index: false, follow: false },
}

export default function BuyOneGiftOnePage() {
  return (
    <>
      <GoogleTag />
      <Script id="meta-pixel-buy-one-gift-one" strategy="afterInteractive">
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
      <Suspense fallback={null}>
        <BuyOneGiftOneClient />
      </Suspense>
      <p className="sr-only">
        {COPY.offerLine} at {STUDIO.name}, {STUDIO.addressLine}, {STUDIO.cityLine}. Bronze is $89
        every 4 weeks. Gold is $124 every 4 weeks. The gifted membership is 28 days for one
        recipient and does not automatically renew.
      </p>
    </>
  )
}
