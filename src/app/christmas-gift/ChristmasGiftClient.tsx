"use client"

import GiftMembershipLanding from "@/components/gift-membership/GiftMembershipLanding"
import {
  COPY,
  FAQS,
  OFFER_ENDS_MS,
  TRACKING_NAME,
  UTM,
} from "@/lib/christmas-gift/config"

export default function ChristmasGiftClient() {
  return (
    <GiftMembershipLanding
      copy={COPY}
      faqs={FAQS}
      offerEndsMs={OFFER_ENDS_MS}
      utm={UTM}
      trackingName={TRACKING_NAME}
      purchaseStorageKey="studioe_christmas_gift_purchase_tracked"
    />
  )
}
