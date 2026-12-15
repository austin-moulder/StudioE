import { NextResponse } from "next/server"
import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY
const resend = resendApiKey ? new Resend(resendApiKey) : null

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = typeof body.name === "string" ? body.name.trim() : ""
    const email = typeof body.email === "string" ? body.email.trim() : ""
    const phone = typeof body.phone === "string" ? body.phone.trim() : ""

    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required." }, { status: 400 })
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Enter a valid email." }, { status: 400 })
    }

    if (!resend) {
      console.warn("Resend API key missing. Partner Event Pass waitlist recorded locally only.", {
        name,
        email,
        phone,
      })
      return NextResponse.json({ message: "You’re on the waitlist." }, { status: 200 })
    }

    const { error } = await resend.emails.send({
      from: "Studio E Waitlist <onboarding@resend.dev>",
      to: "studioelatindance@gmail.com",
      subject: `Partner Event Pass waitlist — ${name}`,
      html: `
        <h2>Partner Event Pass Waitlist</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || "—"}</p>
        <p>Source: /special-offer (expired reservation)</p>
      `,
    })

    if (error) {
      console.error("Waitlist email error:", error)
      return NextResponse.json({ error: "Could not join waitlist. Try again." }, { status: 500 })
    }

    return NextResponse.json({ message: "You’re on the waitlist." }, { status: 200 })
  } catch (error) {
    console.error("Waitlist error:", error)
    return NextResponse.json({ error: "Could not join waitlist. Try again." }, { status: 500 })
  }
}
