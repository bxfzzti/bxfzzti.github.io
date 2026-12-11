import { describe, expect, it } from "vitest";
import { handleRequest } from "../src/index.ts";

const ALLOWED_DAYAI_HOSTS = new Set([
  "dayai.vip",
  "desk.dayai.vip",
  "home.dayai.vip",
  "speedtest.dayai.vip",
  "resume.dayai.vip",
  "gps.dayai.vip",
]);

describe("dayai.vip worker", () => {
  it("serves homepage with only allowlisted dayai.vip hosts", async () => {
    const res = handleRequest(new Request("https://dayai.vip/"));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(res.headers.get("etag")).toBeTruthy();
    const html = await res.text();
    for (const host of ALLOWED_DAYAI_HOSTS) {
      expect(html).toContain(`https://${host}`);
    }
    for (const match of html.matchAll(/(?:[a-z0-9-]+\.)*dayai\.vip/gi)) {
      expect(ALLOWED_DAYAI_HOSTS.has(match[0].toLowerCase())).toBe(true);
    }
  });

  it("redirects www.dayai.vip to apex dayai.vip", () => {
    const res = handleRequest(new Request("https://www.dayai.vip/projects/landesk/?ref=test"));
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://dayai.vip/projects/landesk/?ref=test");
  });

  it("redirects missing trailing slash on project detail pages", () => {
    const res = handleRequest(new Request("https://dayai.vip/projects/landesk"));
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://dayai.vip/projects/landesk/");
  });

  it("serves project detail pages and supports 304 Not Modified", async () => {
    const first = handleRequest(new Request("https://dayai.vip/projects/ios-gps/"));
    expect(first.status).toBe(200);
    const etag = first.headers.get("etag")!;
    const second = handleRequest(
      new Request("https://dayai.vip/projects/ios-gps/", {
        headers: { "If-None-Match": etag },
      }),
    );
    expect(second.status).toBe(304);
  });

  it("serves CSS, JS, SVG, robots.txt, and sitemap.xml", () => {
    expect(handleRequest(new Request("https://dayai.vip/assets/styles.css")).headers.get("content-type")).toContain("text/css");
    expect(handleRequest(new Request("https://dayai.vip/assets/app.js")).headers.get("content-type")).toContain("text/javascript");
    expect(handleRequest(new Request("https://dayai.vip/favicon.ico")).headers.get("content-type")).toContain("image/svg+xml");
    expect(handleRequest(new Request("https://dayai.vip/robots.txt")).status).toBe(200);
    expect(handleRequest(new Request("https://dayai.vip/sitemap.xml")).status).toBe(200);
  });

  it("returns styled 404 for unknown routes and 405 for POST", async () => {
    const notFound = handleRequest(new Request("https://dayai.vip/does-not-exist"));
    expect(notFound.status).toBe(404);
    expect(await notFound.text()).toContain("404");

    const post = handleRequest(new Request("https://dayai.vip/", { method: "POST" }));
    expect(post.status).toBe(405);
  });
});
