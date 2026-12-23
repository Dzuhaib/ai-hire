import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { services } from "@/data/servicesData";
import { industries } from "@/data/industryData";
import { uaeLocations } from "@/data/locationData";
import { blogPosts, cityBlogEntries } from "@/data/blogData";

const LLMS_FULL_PATH = path.join(process.cwd(), "public", "llms-full.txt");
const LLMS_PATH = path.join(process.cwd(), "public", "llms.txt");

let cachedFull: string | null = null;
let cachedIndex: string | null = null;

const pageSections: Record<string, string | undefined> = {
  "/": undefined,
  "/about": "## About AIVized",
  "/services": "## Services",
  "/industries": "## Industries",
  "/locations": "## Locations",
  "/case-studies": "## Example Engagements",
  "/blog": "## Blog Articles",
  "/contact": "## Contact",
  "/privacy-policy": "### Privacy Policy",
  "/terms-of-service": "### Terms of Service",
  "/refund-policy": "### Refund Policy",
  "/services/business-automation": "## Additional Service Pages",
  "/services/social-media-automation": "## Additional Service Pages",
  ...Object.fromEntries(services.map((service) => [`/services/${service.slug}`, `### ${service.title}`])),
  ...Object.fromEntries(
    Object.values(industries).map((industry) => [`/industries/${industry.slug}`, `### ${industry.industry}`])
  ),
  ...Object.fromEntries(uaeLocations.map((location) => [`/locations/${location.slug}`, `### ${location.city}`])),
  ...Object.fromEntries(blogPosts.map((post) => [`/blog/${post.slug}`, `### ${post.title}`])),
  ...Object.fromEntries(cityBlogEntries.map((post) => [`/blog/${post.slug}`, `### ${post.title}`])),
};

function getFullContent(): string {
  if (cachedFull === null) cachedFull = fs.readFileSync(LLMS_FULL_PATH, "utf-8");
  return cachedFull;
}

function getIndexContent(): string | null {
  if (cachedIndex === null) {
    try {
      cachedIndex = fs.readFileSync(LLMS_PATH, "utf-8");
    } catch {
      return null;
    }
  }
  return cachedIndex;
}

function extractSection(content: string, heading: string): string {
  const lines = content.split("\n");
  let start = -1;
  let depth = 0;

  for (let i = 0; i < lines.length; i++) {
    if (lines[i].startsWith(heading)) {
      start = i;
      depth = heading.match(/^#+/)?.[0].length || 2;
      break;
    }
  }

  if (start === -1) return "";

  const result: string[] = [];
  for (let i = start + 1; i < lines.length; i++) {
    const line = lines[i];
    const match = line.match(/^(#{1,6})\s/);
    if (match) {
      const currentDepth = match[1].length;
      if (currentDepth <= depth) break;
    }
    result.push(line);
  }

  return [`# AIVized`, `> ${lines[start].replace(/^#{1,6}\s/, "")}`, "", ...result].join("\n");
}

function withMarkdownHeaders(body: string): Headers {
  const tokenCount = Math.round(body.length / 4);
  return new Headers({
    "Content-Type": "text/markdown; charset=utf-8",
    "Vary": "Accept",
    "x-markdown-tokens": String(tokenCount),
  });
}

export async function GET(request: NextRequest) {
  const requestPath =
    request.headers.get("x-markdown-path") || request.nextUrl.searchParams.get("path") || "/";

  if (!(requestPath in pageSections)) {
    return new NextResponse("Page not found\n", {
      status: 404,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }

  try {
    const fullContent = getFullContent();

    if (requestPath === "/") {
      return new NextResponse(fullContent, { headers: withMarkdownHeaders(fullContent) });
    }

    const heading = pageSections[requestPath];
    const sectionContent = heading ? extractSection(fullContent, heading) : "";
    if (!sectionContent) {
      return new NextResponse("Section not found\n", {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }

    return new NextResponse(sectionContent, { headers: withMarkdownHeaders(sectionContent) });
  } catch {
    const fallback = getIndexContent();
    if (!fallback) {
      return new NextResponse("Service unavailable\n", {
        status: 503,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      });
    }
    return new NextResponse(fallback, { headers: withMarkdownHeaders(fallback) });
  }
}
