import type { Metadata } from "next"
import Script from "next/script"
import GoogleTag from "@/components/analytics/GoogleTag"
import CareerAcceleratorClient from "./CareerAcceleratorClient"

const META_PIXEL_ID = "1976276599649833"

export const metadata: Metadata = {
  title: "Career Accelerator | Studio E 8-Week Career Bootcamp",
  description:
    "Studio E’s 8-week Career Accelerator taught by Austin Moulder. Start with a free Business Growth Lab on Tuesday, December 15th at 6 PM at WEPA Mercado. $799 refundable deposit.",
  openGraph: {
    title: "Career Accelerator – 8-Week Career Bootcamp at Studio E",
    description:
      "Start with a free Business Growth Lab on Dec 15 at WEPA Mercado, then join Austin Moulder’s 8-week accelerator. Live projects, bonuses, and a $799 refundable deposit.",
    images: [
      {
        url: "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Instructors/Austin_Accelerator.jpg",
        width: 1080,
        height: 1350,
        alt: "Austin Moulder, Career Accelerator instructor",
      },
    ],
    url: "https://www.joinstudioe.com/career-accelerator",
    type: "website",
  },
}

export default function CareerAcceleratorPage() {
  return (
    <>
      <GoogleTag />
      <Script id="meta-pixel-career-accelerator" strategy="afterInteractive">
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
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
      <CareerAcceleratorClient />
    </>
  )
}
