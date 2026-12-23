import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

function wantsMarkdown(acceptHeader: string): boolean {
  if (!acceptHeader) return false;
  const entries = acceptHeader.split(",").map((entry) => {
    const [type, ...params] = entry.trim().toLowerCase().split(";");
    let q = 1;
    for (const param of params) {
      const [key, value] = param.trim().split("=");
      if (key === "q") {
        const parsed = Number.parseFloat(value);
        if (!Number.isNaN(parsed)) q = parsed;
      }
    }
    return { type: type.trim(), q };
  });

  const markdownQ = Math.max(
    0,
    ...entries.filter((e) => e.type === "text/markdown" || e.type === "text/x-markdown").map((e) => e.q),
  );
  if (markdownQ <= 0) return false;

  const htmlQ = Math.max(
    0,
    ...entries.filter((e) => e.type === "text/html" || e.type === "application/xhtml+xml").map((e) => e.q),
  );
  return htmlQ === 0 || markdownQ >= htmlQ;
}

export function proxy(request: NextRequest) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return NextResponse.next();
  }

  const accept = request.headers.get("accept") || "";

  if (wantsMarkdown(accept)) {
    const url = request.nextUrl.clone();
    url.pathname = "/api/markdown";
    url.search = "";
    const headers = new Headers(request.headers);
    headers.set("x-markdown-path", request.nextUrl.pathname);
    return NextResponse.rewrite(url, { request: { headers } });
  }

  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon|llms|robots|sitemap|assets|images|\\.well-known).*)",
  ],
};
