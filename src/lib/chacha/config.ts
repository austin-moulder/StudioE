import {
  BALLROOM_POPUP_THEME,
  CANT_MAKE_THIS_WEEK_FAQ,
  type PopupClassLandingConfig,
} from "@/lib/popup-class/types"

export const META_PIXEL_ID = "1976276599649833" as const

export const CHACHA_CONFIG: PopupClassLandingConfig = {
  id: "chacha",
  checkoutUrl: "https://api.leadconnectorhq.com/widget/form/N4PKmZOQ8t1jCOKzKv8b",
  embedCheckout: true,
  spotsStorageKey: "studioe_chacha_spots_left_v2",
  theme: BALLROOM_POPUP_THEME,
  bannerStripe: "ballroom",
  utm: {
    utm_source: "meta",
    utm_medium: "paid_social",
    utm_campaign: "chacha_first_class_free",
  },
  event: {
    name: "Cha-Cha Workshop",
    format: "Street-style cha-cha for the social floor",
    startHour: 19,
    startMinute: 30,
    timeZone: "America/Chicago",
    weekday: 2,
    durationLabel: "7:30 PM to 8:30 PM",
    price: 0,
    compareAtPrice: 30,
    capacity: 20,
    venueName: "Studio E",
    addressLine: "2657 W Division St",
    cityLine: "Chicago, IL",
    neighborhood: "In the heart of Humboldt Park",
    mapsEmbedSrc:
      "https://www.google.com/maps?q=2657+W+Division+St,+Chicago,+IL+60622&output=embed",
  },
  assets: {
    flyer:
      "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Popups/Free_Cha_cha.png",
    video:
      "https://rnlubphxootnmsurnuvr.supabase.co/storage/v1/object/public/assetsv1/Popups/Free_Cha_cha.mp4",
  },
  learnPoints: [
    { lead: "Get the social timing", rest: "so cha-cha feels natural on a crowded floor" },
    { lead: "Leave with something new", rest: "whether this is your first class or your fiftieth" },
    { lead: "Use it the same night", rest: "at the social, not just in the lesson" },
  ],
  copy: {
    accentLabel: "First Class Free · Tuesday Cha-Cha",
    heroHeadline: "Try Cha-Cha Free. Leave With Your Confidence Back.",
    heroSubheadline:
      "All levels welcome. The instructor scales the class up and down so everyone leaves with at least one new thing—street-style cha-cha you can actually use on the social floor.",
    primaryCta: "Reserve My Free Class",
    secondaryCta: "",
    capacityNote:
      "Only 20 free spots available so the instructor can meet you where you are.",
    videoHeadline: "Ballroom Polish. Social Floor Energy.",
    educationHeadline: "The Cha-Cha People Actually Dance.",
    educationBody:
      "This is street-style cha-cha—the version you hear and dance at socials—not a competition syllabus. The room has a little ballroom polish. The dancing is built for a real floor. Beginners get a clear basic. Dancers who already know cha-cha get the next layer. The instructor scales the same material so every level takes away at least one new thing.",
    offerHeadline: "Your First Class Is Free",
    friendHeadline: "",
    friendBody: "",
    priceFriendLine: "$30 class value · Today: $0",
    limitedHeadline: "Only 20 Free Spots Available",
    limitedBody:
      "We keep the room small so the instructor can scale the material and everyone has room to dance.",
    communityHeadline: "One Class. Something New for Every Level.",
    communityBody:
      "Absolute beginners are welcome, and so are people who already dance cha-cha at socials. The curriculum moves with the room, so nobody sits through a class that is only for someone else.",
    communityBadge: "All levels · First class free",
    finalHeadline: "Your Tuesday Night Plans Are Set.",
    finalBody:
      "Reserve your free first cha-cha class, show up, and leave with moves you can dance at the social.",
    countdownEnded: "Class is starting soon.",
    stickyCta: "Reserve My Free Class",
    flyerAlt: "Cha-Cha workshop flyer at Studio E — first class free",
    videoAriaLabel: "Cha-Cha class at Studio E",
  },
  offerBullets: [
    "60-minute street-style cha-cha workshop",
    "The cha-cha danced at socials",
    "Curriculum scaled so every level learns something new",
    "All levels welcome, including absolute beginners",
    "First class free — $30 value, today $0",
    "Personalized instruction in a capped 20-person class",
  ],
  offerTerms: [
    "Offer applies to your first Cha-Cha Workshop class at Studio E.",
    "Reserve a spot in advance — walk-ins are not guaranteed.",
    "Only 20 free spots available per class.",
  ],
  exploreLinks: [
    {
      href: "/merengue",
      label: "Free Merengue first class",
      note: "Wednesdays 6:30 PM",
    },
    {
      href: "/founder-deal",
      label: "First class free — Salsa, Bachata, or Cumbia",
      note: "Reserve any beginner-friendly style",
    },
    {
      href: "/workshops",
      label: "See all upcoming workshops",
      note: "Full schedule across every style",
    },
  ],
  faqs: [
    {
      question: "Is the first class really free?",
      answer:
        "Yes. Your first Cha-Cha Workshop is free when you reserve a spot. The class is normally a $30 value — today it’s $0.",
    },
    {
      question: "Do I need dance experience?",
      answer:
        "No. All levels are welcome, including absolute beginners. The instructor scales the class up and down so everyone leaves with at least one new thing.",
    },
    {
      question: "Is this ballroom cha-cha?",
      answer:
        "The room has a little ballroom feel. The dancing is street-style cha-cha—the kind people dance at socials.",
    },
    {
      question: "What if I’m already dancing cha-cha?",
      answer:
        "Stay. The same class is taught in layers, so experienced dancers get a harder version while beginners stay with the basic.",
    },
    {
      question: "Do I need a partner?",
      answer: "No. Come alone — you’ll still get to practice the social cha-cha.",
    },
    {
      question: "Where is the class?",
      answer: "Studio E, 2657 W Division St, Chicago, IL, in Humboldt Park.",
    },
    {
      question: "How many spots are available?",
      answer:
        "Only 20 spots are available so the instructor can scale the material and everyone has room to move.",
    },
    {
      question: "What time should I arrive?",
      answer: "We recommend arriving 10 to 15 minutes early for check-in.",
    },
    {
      ...CANT_MAKE_THIS_WEEK_FAQ,
      answer:
        "Still reserve your free spot. You’ll get first dibs on the next class so you don’t get sold out again — we hold these several times per month.",
    },
  ],
}
