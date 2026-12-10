import type { Metadata } from "next"
import Script from "next/script"
import { Great_Vibes } from "next/font/google"
import GoogleTag from "@/components/analytics/GoogleTag"
import PopupClassLanding from "@/components/popup-class/PopupClassLanding"
import { CHACHA_CONFIG, META_PIXEL_ID } from "@/lib/chacha/config"

const scriptFont = Great_Vibes({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-popup-script",
  display: "swap",
})

const { assets, event } = CHACHA_CONFIG

export const metadata: Metadata = {
  title: "Free Cha-Cha First Class | Studio E Chicago",
  description:
    "Try street-style cha-cha free at Studio E in Humboldt Park. All levels welcome. First class free ($30 value). Tuesdays 7:30 PM.",
  openGraph: {
    title: "Free Cha-Cha First Class — Studio E",
    description:
      "The cha-cha danced at socials. All levels welcome. First class free. Tuesdays 7:30 PM.",
    url: "https://www.joinstudioe.com/chacha",
    type: "website",
    images: [
      {
        url: assets.flyer,
        width: 1080,
        height: 1080,
        alt: "Cha-Cha workshop flyer — first class free",
      },
    ],
  },
  robots: {
    index: false,
    follow: false,
  },
}

export default function ChachaPage() {
  return (
    <div className={scriptFont.variable}>
      <GoogleTag />
      <Script id="meta-pixel-chacha" strategy="afterInteractive">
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
      <PopupClassLanding config={CHACHA_CONFIG} />
      <p className="sr-only">
        {event.name} at {event.venueName}, {event.addressLine}, {event.cityLine}. Tuesdays{" "}
        {event.durationLabel}.
      </p>
    </div>
  )
}
