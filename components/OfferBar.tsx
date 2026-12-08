"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

const OFFER_ENDS = new Date("2026-12-18T00:00:00+02:00")

function useOfferActive() {
  const [active, setActive] = useState(false)
  useEffect(() => setActive(Date.now() < OFFER_ENDS.getTime()), [])
  return active
}

export default function OfferBar() {
  if (!useOfferActive()) return null
  return (
    <Link
      href="/stays/green-street-blue-view"
      className="flex items-center justify-center h-10 px-4 bg-amber-400 text-gray-900 text-xs sm:text-sm font-semibold hover:bg-amber-300 transition-colors"
    >
      <span className="sm:hidden">Green Street, Blue View: 10% off until 17 Dec</span>
      <span className="hidden sm:inline">
        Special offer: 10% off Green Street, Blue View in Onrus for stays of 5+ nights, until 17 December
      </span>
      <span className="ml-2 underline underline-offset-2">Book now</span>
    </Link>
  )
}

export function OfferSpacer() {
  return useOfferActive() ? <div className="h-10" aria-hidden="true" /> : null
}
