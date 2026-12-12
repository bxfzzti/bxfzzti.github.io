import { SITE_FILES } from "./site-bundle.generated.ts";

const CANONICAL_HOST = "dayai.vip";

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const etagMemo = new Map<string, string>();

export function computeEtag(content: string): string {
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < content.length; i++) {
    const ch = content.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch ^ (i & 0xff);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `"dayai-${(h1 >>> 0).toString(16)}${(h2 >>> 0).toString(16)}"`;
}

function getEtag(key: string, body: string): string {
  let tag = etagMemo.get(key);
  if (!tag) {
    tag = computeEtag(body);
    etagMemo.set(key, tag);
  }
  return tag;
}

function matchesIfNoneMatch(headerVal: string | null, etag: string): boolean {
  if (!headerVal) return false;
  const trimmed = headerVal.trim();
  if (trimmed === "*") return true;
  const target = etag.replace(/^W\//, "");
  return trimmed
    .split(",")
    .map((part) => part.trim().replace(/^W\//, ""))
    .includes(target);
}

function contentTypeFor(route: string): string {
  if (route.endsWith(".css")) return "text/css; charset=utf-8";
  if (route.endsWith(".js")) return "text/javascript; charset=utf-8";
  if (route.endsWith(".svg")) return "image/svg+xml; charset=utf-8";
  if (route.endsWith(".xml")) return "application/xml; charset=utf-8";
  if (route.endsWith(".txt")) return "text/plain; charset=utf-8";
  return "text/html; charset=utf-8";
}

function cacheControlFor(route: string, hasVersionQuery: boolean): string {
  if (route.startsWith("/assets/") && hasVersionQuery) {
    return "public, max-age=31536000, immutable";
  }
  if (route.startsWith("/assets/")) {
    return "public, max-age=300, must-revalidate";
  }
  return "public, max-age=60, must-revalidate";
}

function serveRoute(request: Request, route: string, status = 200): Response {
  const body = SITE_FILES[route];
  const hasVersionQuery = new URL(request.url).searchParams.has("v");
  const headers: Record<string, string> = {
    ...SECURITY_HEADERS,
    "Content-Type": contentTypeFor(route),
    "Cache-Control": status === 200 ? cacheControlFor(route, hasVersionQuery) : "no-store",
  };
  if (status === 200) {
    const etag = getEtag(route, body);
    headers.ETag = etag;
    if (matchesIfNoneMatch(request.headers.get("If-None-Match"), etag)) {
      return new Response(null, { status: 304, headers });
    }
  }
  return new Response(request.method === "HEAD" ? null : body, { status, headers });
}

export function handleRequest(request: Request): Response {
  const url = new URL(request.url);

  if (url.hostname === `www.${CANONICAL_HOST}`) {
    const dest = new URL(url.toString());
    dest.protocol = "https:";
    dest.hostname = CANONICAL_HOST;
    return Response.redirect(dest.toString(), 301);
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: {
        ...SECURITY_HEADERS,
        Allow: "GET, HEAD",
        "Content-Type": "text/plain; charset=utf-8",
      },
    });
  }

  let pathname = url.pathname;
  if (pathname === "/index.html") {
    const dest = new URL("/", url);
    dest.search = url.search;
    return Response.redirect(dest.toString(), 301);
  }
  if (pathname === "/favicon.ico") {
    return serveRoute(request, "/assets/icon.svg", 200);
  }

  if (Object.prototype.hasOwnProperty.call(SITE_FILES, pathname)) {
    return serveRoute(request, pathname, 200);
  }

  if (!pathname.endsWith("/") && Object.prototype.hasOwnProperty.call(SITE_FILES, `${pathname}/`)) {
    const dest = new URL(`${pathname}/`, url);
    dest.search = url.search;
    return Response.redirect(dest.toString(), 301);
  }

  return serveRoute(request, "/404.html", 404);
}

export default {
  fetch(request: Request): Response {
    return handleRequest(request);
  },
};
