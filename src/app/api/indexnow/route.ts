import { NextRequest, NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";

const INDEXNOW_KEY = process.env.INDEXNOW_KEY ?? "e002a936773aea8895e20db3a9fe2cc5";
const HOST = "www.aivized.com";
const CRON_SECRET = process.env.CRON_SECRET;
const MAX_URLS = 100;

/** Reject URLs that are not on our own host. */
function isOwnHost(url: string): boolean {
  try {
    const parsed = new URL(url.startsWith("http") ? url : `https://${HOST}${url}`);
    return parsed.protocol === "https:" && parsed.hostname === HOST;
  } catch {
    return false;
  }
}

function isAuthorized(req: NextRequest): boolean {
  if (!CRON_SECRET) return false;
  const authHeader = req.headers.get("authorization") || "";
  const expected = `Bearer ${CRON_SECRET}`;
  const a = Buffer.from(authHeader);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return unauthorized();

  try {
    const contentLength = Number(req.headers.get("content-length") || "0");
    if (contentLength > 32 * 1024) {
      return NextResponse.json({ error: "Request too large" }, { status: 413 });
    }
    const raw = await req.text();
    if (Buffer.byteLength(raw, "utf8") > 32 * 1024) {
      return NextResponse.json({ error: "Request too large" }, { status: 413 });
    }

    let body: { urls?: unknown };
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
    }

    const urls = body?.urls;
    if (!Array.isArray(urls) || urls.length === 0 || urls.length > MAX_URLS) {
      return NextResponse.json(
        { error: `urls array required (1-${MAX_URLS} entries)` },
        { status: 400 }
      );
    }
    if (!urls.every((u): u is string => typeof u === "string" && u.length > 0 && u.length < 2048)) {
      return NextResponse.json({ error: "Each URL must be a non-empty string" }, { status: 400 });
    }

    const absoluteUrls = urls.map((u) => (u.startsWith("http") ? u : `https://${HOST}${u}`));

    if (absoluteUrls.some((u) => !isOwnHost(u))) {
      return NextResponse.json({ error: "All URLs must belong to " + HOST }, { status: 400 });
    }

    const res = await fetch("https://api.indexnow.org/IndexNow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
        urlList: absoluteUrls,
      }),
      signal: AbortSignal.timeout(10000),
    });

    return NextResponse.json(
      { submitted: absoluteUrls.length, status: res.status },
      { status: res.ok ? 200 : 502 }
    );
  } catch {
    return NextResponse.json({ error: "IndexNow request failed" }, { status: 502 });
  }
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) return unauthorized();

  const url = req.nextUrl.searchParams.get("url");
  if (!url || url.length > 2048) {
    return NextResponse.json({ error: "url param required" }, { status: 400 });
  }

  const absolute = url.startsWith("http") ? url : `https://${HOST}${url}`;
  if (!isOwnHost(absolute)) {
    return NextResponse.json({ error: "URL must belong to " + HOST }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://api.indexnow.org/IndexNow?url=${encodeURIComponent(absolute)}&key=${INDEXNOW_KEY}`,
      { method: "GET", signal: AbortSignal.timeout(10000) }
    );
    return NextResponse.json(
      { submitted: absolute, status: res.status },
      { status: res.ok ? 200 : 502 }
    );
  } catch {
    return NextResponse.json({ error: "IndexNow request failed" }, { status: 502 });
  }
}
