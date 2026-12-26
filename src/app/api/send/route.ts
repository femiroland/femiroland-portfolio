import { EmailTemplate } from "@/components/email-template";
import { config } from "@/data/config";
import { Resend } from "resend";
import { z } from "zod";
import React from "react";

const rateLimit = new Map<string, { count: number; resetAt: number }>();

const RATE_LIMIT_MAX = 3;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;

const Email = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
});

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimit.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimit.set(ip, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });

    return false;
  }

  entry.count++;

  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "Email service is not configured." },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);

    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(ip)) {
      return Response.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json();
    const result = Email.safeParse(body);

    if (!result.success) {
      return Response.json(
        { error: "Please check your details and try again." },
        { status: 400 }
      );
    }

    const { fullName, email, message } = result.data;
    const recipient = config.email.replace(/^mailto:/, "");

    const { data, error } = await resend.emails.send({
      from: "Femi Roland <onboarding@resend.dev>",
      to: [recipient],
      replyTo: email,
      subject: `Portfolio enquiry from ${fullName}`,
      react: React.createElement(EmailTemplate, {
        fullName,
        email,
        message,
      }),
    });

    if (error) {
      console.error("Resend error:", error);

      return Response.json(
        { error: "Unable to send your message right now." },
        { status: 500 }
      );
    }

    return Response.json(
      { success: true, id: data?.id },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);

    return Response.json(
      { error: "An unexpected error occurred." },
      { status: 500 }
    );
  }
}
