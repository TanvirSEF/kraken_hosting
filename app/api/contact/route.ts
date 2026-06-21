/**
 * Contact form API route – sends messages via SMTP (ProtonMail)
 */

import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { getContactEmailHtml } from "@/lib/contact-email-template";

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
    const { name, email, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "All fields are required." },
        { status: 400 }
      );
    }

    // Basic validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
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

    const html = getContactEmailHtml({ name, email, subject, message });

    await transporter.sendMail({
      from: `"Kraken Hosting Contact" <${env.SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      replyTo: email,
      subject: `[Contact] ${subject}`,
      html,
      text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    });

    return NextResponse.json({
      success: true,
      message: "Message sent successfully. We'll respond within 24 hours.",
    });
  } catch (error) {
    console.error("[Contact API]", error);
    const message =
      error instanceof Error ? error.message : "Failed to send message.";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
