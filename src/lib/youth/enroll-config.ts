/**
 * Post-checkout youth enrollment — collect child info after FastPay signup.
 */

export const META_PIXEL_ID = "1976276599649833" as const

export const ENROLL_FORM = {
  id: "bAONiT68YZhcjApZ6jug",
  url: "https://api.leadconnectorhq.com/widget/form/bAONiT68YZhcjApZ6jug",
  name: "Youth Program Child Enrollment",
} as const

export function getEnrollCopy(_now: Date = new Date()) {
  return {
    announcement: "YOU’RE IN · ONE MORE STEP",
    headline: "Tell Us About Your Dancer",
    subheadline:
      "Thanks for joining the Chicago Latin Dance Youth Program. Complete this short form so we can enroll your child and get them ready for class.",
    formIntro:
      "Add each child you want to enroll—preferred days of the week included. We’ll use this to set up their schedule and welcome them on day one.",
    nextStepsHeadline: "What Happens Next",
    nextSteps: [
      "Submit the enrollment form below for each child",
      "You’ll get a text confirming enrollment",
      "Youth classes Tuesday–Thursday, 5:15–6:15 PM at Studio E",
      "You’re on Bronze or Gold with the in-class discounted rate",
    ],
    rollingAdmissionNote:
      "Welcome to the program. Complete enrollment so we can place your child in the right age group and get them dancing right away.",
    footerNote: "Studio E · 2657 W Division St, Chicago, IL",
  }
}
