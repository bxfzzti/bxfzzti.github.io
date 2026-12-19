import { describe, expect, it } from "vitest";
import { handleRequest } from "../src/index.ts";

const ALLOWED_DAYAI_HOSTS = new Set([
  "dayai.vip",
  "desk.dayai.vip",
  "home.dayai.vip",
  "speedtest.dayai.vip",
  "resume.dayai.vip",
  "gps.dayai.vip",
  "draw.dayai.vip",
]);

describe("dayai.vip bilingual worker", () => {
  it("serves zh-CN homepage with only allowlisted dayai.vip hosts", async () => {
    const res = handleRequest(new Request("https://dayai.vip/"));
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toContain("text/html");
    expect(res.headers.get("etag")).toBeTruthy();
    const html = await res.text();
    expect(html).toContain('lang="zh-CN"');
    expect(html).toContain('href="en/"');
    for (const host of ALLOWED_DAYAI_HOSTS) {
      expect(html).toContain(`https://${host}`);
    }
    for (const match of html.matchAll(/(?:[a-z0-9-]+\.)*dayai\.vip/gi)) {
      expect(ALLOWED_DAYAI_HOSTS.has(match[0].toLowerCase())).toBe(true);
    }
  });

  it("serves English homepage (/en/) and redirects /en to /en/", async () => {
    const redir = handleRequest(new Request("https://dayai.vip/en"));
    expect(redir.status).toBe(301);
    expect(redir.headers.get("location")).toBe("https://dayai.vip/en/");

    const res = handleRequest(new Request("https://dayai.vip/en/"));
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('lang="en"');
    expect(html).toContain("8 practical tools");
    expect(html).toContain("Hangzhou Home-Buying Guide");
    expect(html).not.toContain("杭州购房知识");
    expect(html).toContain('href="../"');
  });

  it("redirects www.dayai.vip to apex dayai.vip", () => {
    const res = handleRequest(new Request("https://www.dayai.vip/en/projects/landesk/?ref=test"));
    expect(res.status).toBe(301);
    expect(res.headers.get("location")).toBe("https://dayai.vip/en/projects/landesk/?ref=test");
  });

  it("redirects missing trailing slash on zh & en project detail pages", () => {
    const zh = handleRequest(new Request("https://dayai.vip/projects/landesk"));
    expect(zh.status).toBe(301);
    expect(zh.headers.get("location")).toBe("https://dayai.vip/projects/landesk/");

    const en = handleRequest(new Request("https://dayai.vip/en/projects/landesk"));
    expect(en.status).toBe(301);
    expect(en.headers.get("location")).toBe("https://dayai.vip/en/projects/landesk/");
  });

  it("serves English & Chinese detail pages and supports 304 Not Modified", async () => {
    const first = handleRequest(new Request("https://dayai.vip/en/projects/ios-gps/"));
    expect(first.status).toBe(200);
    const html = await first.text();
    expect(html).toContain('lang="en"');
    expect(html).toContain("https://gps.dayai.vip");
    const etag = first.headers.get("etag")!;
    const second = handleRequest(
      new Request("https://dayai.vip/en/projects/ios-gps/", {
        headers: { "If-None-Match": etag },
      }),
    );
    expect(second.status).toBe(304);
  });

  it("serves versioned CSS/JS with immutable cache, SVG, robots.txt, and sitemap.xml", async () => {
    const css = handleRequest(new Request("https://dayai.vip/assets/styles.css?v=12345678"));
    expect(css.headers.get("content-type")).toContain("text/css");
    expect(css.headers.get("cache-control")).toContain("immutable");
    expect(handleRequest(new Request("https://dayai.vip/assets/app.js?v=12345678")).headers.get("content-type")).toContain("text/javascript");
    const ogRes = handleRequest(new Request("https://dayai.vip/assets/og.jpg"));
    expect(ogRes.status).toBe(200);
    expect(ogRes.headers.get("content-type")).toBe("image/jpeg");
    expect(handleRequest(new Request("https://dayai.vip/favicon.ico")).headers.get("content-type")).toContain("image/svg+xml");
    expect(handleRequest(new Request("https://dayai.vip/robots.txt")).status).toBe(200);
    expect(handleRequest(new Request("https://dayai.vip/sitemap.xml")).status).toBe(200);
    const adsTxt = handleRequest(new Request("https://dayai.vip/ads.txt"));
    expect(adsTxt.status).toBe(200);
    expect(adsTxt.headers.get("content-type")).toContain("text/plain");
    expect(await adsTxt.text()).toBe("google.com, pub-1083831011008855, DIRECT, f08c47fec0942fa0\n");
    const rootHtml = await handleRequest(new Request("https://dayai.vip/")).text();
    expect(rootHtml).toContain('name="google-adsense-account" content="ca-pub-1083831011008855"');
  });

  it("serves bilingual /privacy/ and /about/ pages with trailing-slash redirects and AdSense disclosures", async () => {
    const privRedir = handleRequest(new Request("https://dayai.vip/privacy"));
    expect(privRedir.status).toBe(301);
    expect(privRedir.headers.get("location")).toBe("https://dayai.vip/privacy/");

    const aboutRedir = handleRequest(new Request("https://dayai.vip/about"));
    expect(aboutRedir.status).toBe(301);
    expect(aboutRedir.headers.get("location")).toBe("https://dayai.vip/about/");

    const privZh = handleRequest(new Request("https://dayai.vip/privacy/"));
    expect(privZh.status).toBe(200);
    expect(await privZh.text()).toContain("adssettings.google.com");

    const privEn = handleRequest(new Request("https://dayai.vip/en/privacy/"));
    expect(privEn.status).toBe(200);
    expect(await privEn.text()).toContain("Google AdSense");

    const aboutZh = handleRequest(new Request("https://dayai.vip/about/"));
    expect(aboutZh.status).toBe(200);
    expect(await aboutZh.text()).toContain("bxfzzti");

    const aboutEn = handleRequest(new Request("https://dayai.vip/en/about/"));
    expect(aboutEn.status).toBe(200);
    expect(await aboutEn.text()).toContain("About dayai.vip");
  });

  it("redirects short network paths on dayai.vip to their matching short subdomains", () => {
    const pairs: Array<[string, string]> = [
      ["https://dayai.vip/wifi", "https://wifi.dayai.vip/"],
      ["https://dayai.vip/wifi/", "https://wifi.dayai.vip/"],
      ["https://dayai.vip/wifi/mac.sh", "https://wifi.dayai.vip/mac.sh"],
      ["https://dayai.vip/net", "https://net.dayai.vip/"],
      ["https://dayai.vip/speed", "https://speed.dayai.vip/"],
      ["https://dayai.vip/ping", "https://ping.dayai.vip/"],
      ["https://dayai.vip/clash", "https://clash.dayai.vip/"],
      ["https://dayai.vip/test", "https://test.dayai.vip/"],
      ["https://dayai.vip/speedtest?v=1", "https://speedtest.dayai.vip/?v=1"],
    ];
    for (const [src, expected] of pairs) {
      const res = handleRequest(new Request(src));
      expect(res.status).toBe(301);
      expect(res.headers.get("location")).toBe(expected);
    }
  });

  it("returns styled 404 for unknown routes and 405 for POST", async () => {
    const notFound = handleRequest(new Request("https://dayai.vip/does-not-exist"));
    expect(notFound.status).toBe(404);
    expect(await notFound.text()).toContain("404");

    const post = handleRequest(new Request("https://dayai.vip/", { method: "POST" }));
    expect(post.status).toBe(405);
  });
});
