import { NextRequest, NextResponse } from "next/server";
import { escapeHtml, getClientIp, isRateLimited, stripControlChars } from "@/lib/contact";

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL || "info@aivized.com";
const EMAIL_FROM = process.env.CONTACT_FROM_EMAIL || "AIVized Website <notifications@aivized.com>";
const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY;
const MAX_BODY_BYTES = 16 * 1024;

const VALID_SUBJECTS = [
  "General Inquiry",
  "AI Systems",
  "Automations",
  "SEO & GEO",
  "Digital Marketing",
  "Web Development",
  "Desktop Software",
  "UGC AI Videos",
  "Partnership",
  "Support",
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function isSameOrigin(req: NextRequest): boolean {
  if (req.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try {
    const originHost = new URL(origin).host;
    const allowed = new Set([
      req.headers.get("host") || "",
      "www.aivized.com",
      "aivized.com",
      "localhost:3000",
    ]);
    return allowed.has(originHost);
  } catch {
    return false;
  }
}

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
  if (!TURNSTILE_SECRET_KEY) return true;
  if (!token) return false;
  try {
    const form = new URLSearchParams({
      secret: TURNSTILE_SECRET_KEY,
      response: token,
      remoteip: ip,
    });
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: form,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return false;
    const outcome = (await res.json()) as { success?: boolean };
    return outcome.success === true;
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const noStore = { "Cache-Control": "no-store" };
  try {
    if (!isSameOrigin(req)) {
      return NextResponse.json({ ok: false, error: "Invalid request origin." }, { status: 403, headers: noStore });
    }

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.toLowerCase().startsWith("application/json")) {
      return NextResponse.json({ ok: false, error: "Unsupported content type." }, { status: 415, headers: noStore });
    }

    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413, headers: noStore });
    }

    const ip = getClientIp(req.headers);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: "Too many messages. Please try again in a few minutes." },
        { status: 429, headers: noStore },
      );
    }

    const raw = await req.text();
    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ ok: false, error: "Request too large." }, { status: 413, headers: noStore });
    }

    let data: Record<string, unknown> | null = null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        data = parsed as Record<string, unknown>;
      }
    } catch {
      data = null;
    }
    if (!data) {
      return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400, headers: noStore });
    }

    const name = stripControlChars(String(data.name ?? "")).slice(0, 100);
    const email = String(data.email ?? "").trim();
    const subject = String(data.subject ?? "").trim();
    const message = String(data.message ?? "").trim();
    const honeypot = String(data.company ?? "").trim();
    const turnstileToken = String(data.turnstileToken ?? "").trim();

    if (honeypot) {
      return NextResponse.json({ ok: true }, { status: 200, headers: noStore });
    }

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400, headers: noStore });
    }
    if (!isValidEmail(email) || email.length > 200) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400, headers: noStore });
    }
    if (!VALID_SUBJECTS.includes(subject)) {
      return NextResponse.json({ ok: false, error: "Please choose a subject." }, { status: 400, headers: noStore });
    }
    if (message.length < 10 || message.length > 5000) {
      return NextResponse.json(
        { ok: false, error: "Please write a message between 10 and 5000 characters." },
        { status: 400, headers: noStore },
      );
    }

    if (TURNSTILE_SECRET_KEY) {
      const verified = await verifyTurnstile(turnstileToken, ip);
      if (!verified) {
        return NextResponse.json(
          { ok: false, error: "Verification failed. Please refresh the page and try again." },
          { status: 400, headers: noStore },
        );
      }
    }

    if (!RESEND_API_KEY) {
      console.error("Contact form: RESEND_API_KEY is not set");
      return NextResponse.json(
        { ok: false, error: "Email is not configured. Please contact us directly at info@aivized.com." },
        { status: 500, headers: noStore },
      );
    }

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#111">
        <h2 style="margin:0 0 16px">New contact enquiry</h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px">
          <tr><td style="padding:8px 0;color:#666;width:110px">Name</td><td style="padding:8px 0">${escapeHtml(name)}</td></tr>
          <tr><td style="padding:8px 0;color:#666">Email</td><td style="padding:8px 0">${escapeHtml(email)}</td></tr>
          <tr><td style="padding:8px 0;color:#666">Subject</td><td style="padding:8px 0">${escapeHtml(subject)}</td></tr>
          <tr><td style="padding:8px 0;color:#666">Received</td><td style="padding:8px 0">${new Date().toLocaleString("en-AE", { timeZone: "Asia/Dubai" })} (GST)</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #eee;margin:20px 0" />
        <p style="white-space:pre-wrap;line-height:1.6;margin:0">${escapeHtml(message)}</p>
      </div>
    `;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: EMAIL_FROM,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `Contact form: ${subject} — ${name}`,
        html,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Contact form: Resend error", res.status, detail.slice(0, 500));
      return NextResponse.json(
        { ok: false, error: "We could not send your message. Please email info@aivized.com directly." },
        { status: 502, headers: noStore },
      );
    }

    return NextResponse.json({ ok: true }, { headers: noStore });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again or email info@aivized.com." },
      { status: 500, headers: noStore },
    );
  }
}
