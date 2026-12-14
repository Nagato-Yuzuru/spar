# spar has a single user: Access is its whole login layer, for production and
# for every Preview alike. The hostnames match `domains` in web/cloudflare.config.ts.

resource "cloudflare_zero_trust_access_identity_provider" "otp" {
  account_id = var.cloudflare_account_id
  name       = "One-time PIN"
  type       = "onetimepin"
  config     = {}
}

resource "cloudflare_zero_trust_access_policy" "owner" {
  account_id = var.cloudflare_account_id
  name       = "spar owner"
  decision   = "allow"
  include    = [for email in var.access_emails : { email = { email = email } }]
}

resource "cloudflare_zero_trust_access_application" "spar" {
  account_id = var.cloudflare_account_id
  name       = "spar"
  type       = "self_hosted"
  destinations = [
    { type = "public", uri = "spar.yuzuru.me" },
    { type = "public", uri = "*.spar-preview.yuzuru.me" },
  ]
  allowed_idps              = [cloudflare_zero_trust_access_identity_provider.otp.id]
  auto_redirect_to_identity = true
  # Long sessions keep starting a practice on mobile to one screen.
  session_duration = "720h"
  policies = [
    { id = cloudflare_zero_trust_access_policy.owner.id, precedence = 1 },
  ]
}
