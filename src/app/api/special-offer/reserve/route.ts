import { NextRequest, NextResponse } from "next/server"
import {
  COOKIE_NAME,
  RESERVATION_MS,
  type ReservationResponse,
  type ReservationStatus,
} from "@/lib/special-offer/config"

const COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 // remember expired state for 24h

function parseCookie(raw: string | undefined): { expiresAt: number } | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as { expiresAt?: unknown }
    if (typeof parsed.expiresAt !== "number" || !Number.isFinite(parsed.expiresAt)) return null
    return { expiresAt: parsed.expiresAt }
  } catch {
    return null
  }
}

function buildResponse(
  status: ReservationStatus,
  expiresAt: number | null,
  serverNow: number
): ReservationResponse {
  const remainingMs =
    status === "active" && expiresAt != null ? Math.max(0, expiresAt - serverNow) : 0
  return { status, expiresAt, remainingMs, serverNow }
}

function withCookie(
  body: ReservationResponse,
  expiresAt: number,
  request: NextRequest
): NextResponse {
  const response = NextResponse.json(body)
  const secure = request.nextUrl.protocol === "https:"
  response.cookies.set({
    name: COOKIE_NAME,
    value: JSON.stringify({ expiresAt }),
    httpOnly: true,
    sameSite: "lax",
    secure,
    path: "/",
    maxAge: COOKIE_MAX_AGE_SECONDS,
  })
  return response
}

function readStatus(request: NextRequest): ReservationResponse {
  const serverNow = Date.now()
  const existing = parseCookie(request.cookies.get(COOKIE_NAME)?.value)

  if (!existing) {
    return buildResponse("idle", null, serverNow)
  }

  if (existing.expiresAt <= serverNow) {
    return buildResponse("expired", existing.expiresAt, serverNow)
  }

  return buildResponse("active", existing.expiresAt, serverNow)
}

/** Read current reservation for this browser/session. */
export async function GET(request: NextRequest) {
  return NextResponse.json(readStatus(request))
}

/**
 * Start (or resume) a 10-minute Partner Event Pass reservation.
 * First Claim click creates the timer. Refresh keeps the same window.
 * Once expired, the same browser cannot restart the $49 rate.
 */
export async function POST(request: NextRequest) {
  const serverNow = Date.now()
  const existing = parseCookie(request.cookies.get(COOKIE_NAME)?.value)

  if (existing) {
    if (existing.expiresAt <= serverNow) {
      const body = buildResponse("expired", existing.expiresAt, serverNow)
      return withCookie(body, existing.expiresAt, request)
    }

    const body = buildResponse("active", existing.expiresAt, serverNow)
    return withCookie(body, existing.expiresAt, request)
  }

  const expiresAt = serverNow + RESERVATION_MS
  const body = buildResponse("active", expiresAt, serverNow)
  return withCookie(body, expiresAt, request)
}
