import { cloudflare } from "@cloudflare/vite-plugin";
import { cloudflareTest } from "@cloudflare/vitest-plugin";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite-plus";

export default defineConfig({
  plugins: [react(), cloudflare()],
  test: {
    projects: [
      {
        plugins: [cloudflareTest({ config: true })],
        test: { name: "worker", include: ["src/worker/**/*.test.ts"] },
      },
    ],
  },
  lint: {
    ignorePatterns: [".cloudflare/**"],
    options: { typeAware: true, typeCheck: true },
  },
});
