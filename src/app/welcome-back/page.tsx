import type { Metadata } from "next"
import Script from "next/script"
import GoogleTag from "@/components/analytics/GoogleTag"
import { DEAL, META_PIXEL_ID, PHOTOS } from "@/lib/welcome-back/config"
import WelcomeBackClient from "./WelcomeBackClient"

export const metadata: Metadata = {
  title: "Welcome Back | 2 Weeks Unlimited for $49",
  description:
    "Welcome-back rate for people who connected with Studio E and went quiet: two weeks of unlimited classes for $49 through December 31 at 11:59 PM CT. One-time payment. If you stay, your $49 rolls into any membership you choose.",
  openGraph: {
    title: "Welcome back to Studio E — 2 weeks unlimited for $49",
    description:
      "Open through December 31 at 11:59 PM CT. Two weeks unlimited for $49. If you stay, that $49 rolls into any membership you choose.",
    url: "https://www.joinstudioe.com/welcome-back",
    type: "website",
    images: [{ url: PHOTOS[0], alt: "Studio E dancers together" }],
  },
  robots: { index: false, follow: false },
}

export default function WelcomeBackPage() {
  return (
    <>
      <GoogleTag />
      <Script id="meta-pixel-welcome-back" strategy="afterInteractive">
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
      <WelcomeBackClient />
      <p className="sr-only">
        {DEAL.name} at {DEAL.venueName}, {DEAL.addressLine}, {DEAL.cityLine}. ${DEAL.price} for{" "}
        {DEAL.durationDays} days of unlimited classes. Offer ends December 31 at 11:59 PM Central.
        One-time payment. If you stay, the ${DEAL.price} rolls into any membership you choose.
      </p>
    </>
  )
}
