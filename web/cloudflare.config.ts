import { defineConfig } from "cf/config";
import * as entrypoint from "./src/worker/index.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: {
    name: "spar",
    compatibilityDate: "2026-11-27",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint,
    // Only the Access-protected custom domains below serve traffic: workers.dev
    // and its preview URLs would bypass Access.
    workersDev: false,
    previewUrls: false,
    domains: [
      "spar.yuzuru.me",
      // Previews only, served as pr-<N>.spar-preview.yuzuru.me. Keep this host
      // one level below the zone: a deeper one needs a paid Advanced
      // Certificate Manager wildcard.
      { hostname: "spar-preview.yuzuru.me", production: false, previews: true },
    ],
    observability: { enabled: true, traces: { enabled: true } },
    assets: {
      notFoundHandling: "single-page-application",
      // Probes must reach the Worker, not the SPA fallback.
      runWorkerFirst: ["/api/*", "/-/*"],
    },
  },
  // Previews share production's storage unless a binding picks a different
  // resource: once bindings exist, take `ctx` and branch on ctx.isPreview.
});
