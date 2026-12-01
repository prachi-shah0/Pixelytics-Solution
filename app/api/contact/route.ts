import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";

const enquirySchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(100),
  organization: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Valid email address is required.").max(140),
  phone: z.string().trim().max(30).optional().default(""),
  service: z.string().trim().min(2, "Service selection is required.").max(80),
  description: z
    .string()
    .trim()
    .min(15, "Please provide a brief project description (min 15 characters).")
    .max(4000),
  budget: z.string().trim().max(80).optional().default(""),
  timeline: z.string().trim().max(80).optional().default(""),
  website: z.string().optional().default(""), // Honeypot
});

// Simple per-IP in-memory rate limiter (5 requests per 15 minutes)
const rateMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[char] || char;
  });
}

export async function POST(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Too many enquiries submitted recently. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message || "Please check all required fields.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const data = parsed.data;

  // Honeypot spam trap: silently discard bot submissions
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json({
      ok: true,
      message: "Enquiry received.",
    });
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const ownerEmail = process.env.OWNER_EMAIL?.trim();
  const brandName = process.env.BRAND_NAME?.trim() || "Pixelytics Solutions";

  const isConfigured = Boolean(smtpHost && smtpUser && smtpPass && ownerEmail);

  if (!isConfigured) {
    const isDev = process.env.NODE_ENV !== "production";
    return NextResponse.json(
      {
        ok: false,
        configRequired: true,
        error: isDev
          ? "Development Notice: SMTP email credentials are not configured yet. Add SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and OWNER_EMAIL to .env.local to send live email notifications."
          : "The enquiry email service is currently being configured. Please try again later.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const fromAddress = `"${brandName}" <${smtpUser}>`;

    const ownerText = [
      `New Project Enquiry — ${brandName}`,
      `----------------------------------------`,
      `Full Name: ${data.fullName}`,
      `Business / Organization: ${data.organization || "Not provided"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Service Required: ${data.service}`,
      `Estimated Budget: ${data.budget || "Not provided"}`,
      `Preferred Timeline: ${data.timeline || "Not provided"}`,
      ``,
      `Project Description:`,
      data.description,
    ].join("\n");

    const ownerHtml = `
      <div style="font-family:Inter,Arial,sans-serif;background:#FAF7F2;padding:24px;color:#141413">
        <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E4DFD7;border-radius:12px;overflow:hidden">
          <div style="background:#141413;padding:20px 24px;color:#FAF7F2">
            <h2 style="margin:0;font-size:18px">New Project Enquiry — <span style="color:#E8590C">${escapeHtml(brandName)}</span></h2>
          </div>
          <div style="padding:24px;font-size:14px;line-height:1.6">
            <p><strong>Full Name:</strong> ${escapeHtml(data.fullName)}</p>
            <p><strong>Business / Organization:</strong> ${escapeHtml(data.organization || "Not provided")}</p>
            <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
            <p><strong>Phone:</strong> ${escapeHtml(data.phone || "Not provided")}</p>
            <p><strong>Service Required:</strong> ${escapeHtml(data.service)}</p>
            <p><strong>Estimated Budget:</strong> ${escapeHtml(data.budget || "Not provided")}</p>
            <p><strong>Preferred Timeline:</strong> ${escapeHtml(data.timeline || "Not provided")}</p>
            <hr style="border:none;border-top:1px solid #E4DFD7;margin:16px 0"/>
            <p><strong>Project Description:</strong></p>
            <p style="white-space:pre-wrap;background:#FAF7F2;padding:12px;border-radius:8px;border:1px solid #E4DFD7">${escapeHtml(data.description)}</p>
          </div>
        </div>
      </div>
    `;

    const confirmationHtml = `
      <div style="font-family:Inter,Arial,sans-serif;background:#FAF7F2;padding:24px;color:#141413">
        <div style="max-width:560px;margin:0 auto;background:#FFFFFF;border:1px solid #E4DFD7;border-radius:12px;overflow:hidden">
          <div style="background:#141413;padding:20px 24px;color:#FAF7F2">
            <strong style="font-size:16px">${escapeHtml(brandName)}<span style="color:#E8590C">.</span></strong>
          </div>
          <div style="padding:24px;font-size:14px;line-height:1.7">
            <p>Hi ${escapeHtml(data.fullName)},</p>
            <p>Thank you for reaching out to ${escapeHtml(brandName)}. We have received your enquiry regarding <strong>${escapeHtml(data.service)}</strong>.</p>
            <p>We will review the details you shared and get back to you to clarify requirements and discuss possible next steps.</p>
            <p style="margin-top:20px">Best regards,<br/><strong>${escapeHtml(brandName)}</strong><br/>Ahmedabad, Gujarat, India</p>
          </div>
        </div>
      </div>
    `;

    await Promise.all([
      transporter.sendMail({
        from: fromAddress,
        to: ownerEmail,
        replyTo: data.email,
        subject: `New Project Enquiry: ${data.fullName} (${data.service})`,
        text: ownerText,
        html: ownerHtml,
      }),
      transporter.sendMail({
        from: fromAddress,
        to: data.email,
        replyTo: ownerEmail,
        subject: `We received your enquiry — ${brandName}`,
        text: `Hi ${data.fullName},\n\nThank you for reaching out to ${brandName}. We have received your enquiry regarding ${data.service} and will review your details shortly.\n\nBest regards,\n${brandName}`,
        html: confirmationHtml,
      }),
    ]);

    return NextResponse.json({
      ok: true,
      message:
        "Thank you. Your project enquiry has been sent, and a confirmation email is on its way to your inbox.",
    });
  } catch (error) {
    console.error("Contact enquiry email error:", error);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not deliver your enquiry due to a mail server error. Please verify SMTP settings or try again later.",
      },
      { status: 500 }
    );
  }
}
