variable "cloudflare_account_id" {
  description = "Cloudflare account that owns every spar resource and the state bucket."
  type        = string
}

variable "state_passphrase" {
  description = "Passphrase for OpenTofu state and plan encryption."
  type        = string
  sensitive   = true
  ephemeral   = true
}

variable "access_emails" {
  description = "Email addresses allowed through Cloudflare Access to spar and its Previews."
  type        = list(string)
}
