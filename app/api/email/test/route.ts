import { NextResponse } from "next/server";
import { Resend } from "resend";
import { WelcomeEmail } from "@/emails/WelcomeEmail";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST() {
  if (!process.env.RESEND_API_KEY) return NextResponse.json({ error: "RESEND_API_KEY missing" }, { status: 500 });
  const from = process.env.RESEND_FROM_EMAIL || "SaaS <noreply@example.com>";
  const { data, error } = await resend.emails.send({
    from,
    to: "you@example.com",
    subject: "Welcome to SaaS Starter",
    react: WelcomeEmail({ name: "Friend" }),
  });
  if (error) return NextResponse.json({ error }, { status: 500 });
  return NextResponse.json({ ok: true, id: data?.id });
}

