import { SITE_BINARY_FILES, SITE_FILES } from "./site-bundle.generated.ts";

const CANONICAL_HOST = "dayai.vip";

const SHORT_PATH_HOSTS: Record<string, string> = {
  wifi: "wifi.dayai.vip",
  net: "net.dayai.vip",
  speed: "speed.dayai.vip",
  ping: "ping.dayai.vip",
  clash: "clash.dayai.vip",
  test: "test.dayai.vip",
  speedtest: "speedtest.dayai.vip",
};

const SECURITY_HEADERS: Record<string, string> = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
};

const etagMemo = new Map<string, string>();
const binaryMemo = new Map<string, Uint8Array<ArrayBuffer>>();

function decodeBase64(b64: string): Uint8Array<ArrayBuffer> {
  const bin = atob(b64);
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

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
  if (route.endsWith(".jpg") || route.endsWith(".jpeg")) return "image/jpeg";
  if (route.endsWith(".png")) return "image/png";
  if (route.endsWith(".xml")) return "application/xml; charset=utf-8";
  if (route.endsWith(".txt")) return "text/plain; charset=utf-8";
  return "text/html; charset=utf-8";
}

function cacheControlFor(route: string, hasVersionQuery: boolean): string {
  if (route.startsWith("/assets/") && hasVersionQuery) {
    return "public, max-age=31536000, immutable";
  }
  if (route.startsWith("/assets/") && /\.(?:jpg|jpeg|png|svg)$/i.test(route)) {
    return "public, max-age=86400, stale-while-revalidate=604800";
  }
  if (route.startsWith("/assets/")) {
    return "public, max-age=300, must-revalidate";
  }
  return "public, max-age=60, must-revalidate";
}

function serveBinaryRoute(request: Request, route: string): Response {
  const b64 = SITE_BINARY_FILES[route];
  const hasVersionQuery = new URL(request.url).searchParams.has("v");
  const etag = getEtag(route, b64);
  const headers: Record<string, string> = {
    ...SECURITY_HEADERS,
    "Content-Type": contentTypeFor(route),
    "Cache-Control": cacheControlFor(route, hasVersionQuery),
    ETag: etag,
  };
  if (matchesIfNoneMatch(request.headers.get("If-None-Match"), etag)) {
    return new Response(null, { status: 304, headers });
  }
  let bytes = binaryMemo.get(route);
  if (!bytes) {
    bytes = decodeBase64(b64);
    binaryMemo.set(route, bytes);
  }
  return new Response(request.method === "HEAD" ? null : bytes, { status: 200, headers });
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

  const shortMatch = pathname.match(/^\/([a-z]+)(\/.*)?$/i);
  if (shortMatch) {
    const key = shortMatch[1].toLowerCase();
    const targetHost = SHORT_PATH_HOSTS[key];
    if (targetHost) {
      const restPath = shortMatch[2] || "/";
      const dest = new URL(`https://${targetHost}${restPath}`);
      dest.search = url.search;
      return Response.redirect(dest.toString(), 301);
    }
  }

  if (Object.prototype.hasOwnProperty.call(SITE_FILES, pathname)) {
    return serveRoute(request, pathname, 200);
  }

  if (Object.prototype.hasOwnProperty.call(SITE_BINARY_FILES, pathname)) {
    return serveBinaryRoute(request, pathname);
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
