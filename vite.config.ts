import { defineConfig } from "vite-plus";
// .oxfmtrc.json is the formatter config: editors read it directly, and
// `vp fmt` gets it through this import.
import fmt from "./.oxfmtrc.json" with { type: "json" };

export default defineConfig({ fmt });
