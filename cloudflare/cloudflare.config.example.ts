import { defineConfig } from "cf/config";
import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

export default defineConfig({
  accountId: "YOUR_CLOUDFLARE_ACCOUNT_ID",
  worker: {
    name: "dayai-vip",
    entrypoint,
    compatibilityDate: "2026-12-11",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["dayai.vip", "www.dayai.vip"],
    workersDev: false,
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 1 },
      traces: { enabled: true, headSamplingRate: 0.1 },
    },
  },
});
