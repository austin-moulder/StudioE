"use client"

import GiftMembershipLanding from "@/components/gift-membership/GiftMembershipLanding"
import {
  COPY,
  FAQS,
  OFFER_ENDS_MS,
  TRACKING_NAME,
  UTM,
} from "@/lib/buy-one-gift-one/config"

export default function BuyOneGiftOneClient() {
  return (
    <GiftMembershipLanding
      copy={COPY}
      faqs={FAQS}
      offerEndsMs={OFFER_ENDS_MS}
      utm={UTM}
      trackingName={TRACKING_NAME}
      purchaseStorageKey="studioe_bogo_purchase_tracked"
    />
  )
}
