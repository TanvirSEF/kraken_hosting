/**
 * Newsletter signup API – sends footer signup emails via SMTP
 */

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getNewsletterSignupHtml } from "@/lib/newsletter-email-template";

const RECIPIENT_EMAIL = "support@krakenhosting.io";

const requiredEnvVars = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_PASSWORD",
] as const;

function validateEnv(): Record<(typeof requiredEnvVars)[number], string> {
  const missing = requiredEnvVars.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(
      `Missing SMTP configuration. Add these to .env or .env.local: ${missing.join(", ")}`
    );
  }
  return process.env as unknown as Record<(typeof requiredEnvVars)[number], string>;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email } = body;

    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, error: "Email is required." },
        { status: 400 }
      );
    }

    const trimmedEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address." },
        { status: 400 }
      );
    }

    const env = validateEnv();

    const transporter = nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: parseInt(env.SMTP_PORT, 10),
      secure: false,
      auth: {
        user: env.SMTP_USER,
        pass: env.SMTP_PASSWORD,
      },
    });

    const html = getNewsletterSignupHtml(trimmedEmail);

    await transporter.sendMail({
      from: `"Kraken Hosting Newsletter" <${env.SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      replyTo: trimmedEmail,
      subject: `[Newsletter Signup] ${trimmedEmail}`,
      html,
      text: `New newsletter signup: ${trimmedEmail}\n\nCollected via footer at krakenhosting.io`,
    });

    return NextResponse.json({
      success: true,
      message: "Thanks for signing up! We'll keep you posted on special offers.",
    });
  } catch (error) {
    console.error("[Newsletter API]", error);
    const msg =
      error instanceof Error ? error.message : "Failed to sign up.";
    return NextResponse.json(
      { success: false, error: msg },
      { status: 500 }
    );
  }
}
