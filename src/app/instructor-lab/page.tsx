import type { Metadata } from "next"
import Script from "next/script"
import GoogleTag from "@/components/analytics/GoogleTag"
import InstructorLabClient from "./InstructorLabClient"

const META_PIXEL_ID = "1976276599649833"

export const metadata: Metadata = {
  title: "4-Week Latin Dance Instructor Training in Chicago | Studio E",
  description:
    "Apply for Studio E’s selective 4-Week Instructor Lab in Humboldt Park, Chicago. $699 refundable deposit. Train 3 hours per week in Salsa, Bachata, and Cumbia teaching — then be considered for the paid instructor team.",
  openGraph: {
    title: "4-Week Latin Dance Instructor Training in Chicago | Studio E",
    description:
      "Selective 4-week Instructor Lab for Salsa, Bachata, and Cumbia dancers. $699 refundable deposit. 3 hours per week, in person at Studio E. Apply for the next Instructor Lab cohort.",
    url: "https://www.joinstudioe.com/instructor-lab",
    type: "website",
  },
}

export default function InstructorLabPage() {
  return (
    <>
      <GoogleTag />
      <Script id="meta-pixel-instructor-lab" strategy="afterInteractive">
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
      <InstructorLabClient />
      <p className="sr-only">
        Studio E 4-Week Instructor Lab in Chicago. $699 refundable deposit. Three hours per week
        for four weeks. Salsa, Bachata, and Cumbia instructor pathway. Unlimited class access.
        One deposit covers up to 3 retakes. Apply for the next Instructor Lab cohort.
      </p>
    </>
  )
}
