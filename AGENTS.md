# spar — agent notes

## Cloudflare tooling

- Bindings: give each one a non-production resource under `ctx.isPreview`; Previews otherwise share production data.
- Define new resources in `infra/` (OpenTofu); `cf deploy --no-provision` keeps cf from creating them.

## Platform references without a skill

- **Cloudflare Sandbox** (`@cloudflare/sandbox`): use the 1.x line (`^1`, GA since 2026-09-30).
  The upstream `sandbox-*` skills still describe 1.0 as an `@next` preview, so they are not installed.
  Docs: https://developers.cloudflare.com/sandbox/ — agent-oriented index: https://developers.cloudflare.com/sandbox/llms.txt
