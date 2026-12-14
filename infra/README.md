# infra

Account-level Cloudflare resources whose lifecycle is independent of app releases
(Access, AI Gateway, D1/R2 creation, DNS, spend limits). App-coupled config —
bindings, Durable Object migrations, D1 migrations — lives with the code in
`web/cloudflare.config.ts`.

Credentials come from the environment. Locally, `fnox exec` injects them from
the 1Password vault `spar`; `fnox.toml` declares which variables exist. CI/CD
never uses fnox: workflows get them from GitHub environment secrets or OIDC.

| Variable                                      | What it is                                                  |
| --------------------------------------------- | ----------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`                        | API token for the Cloudflare provider                       |
| `TF_VAR_cloudflare_account_id`                | Account ID; also forms the R2 state endpoint                |
| `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` | R2 API token for the state bucket                           |
| `TF_VAR_state_passphrase`                     | State and plan encryption passphrase                        |
| `TF_VAR_access_emails`                        | Emails Access lets in, as an HCL list: `["me@example.com"]` |

## One-time bootstrap

1. Create the R2 bucket `spar-tofu-state` in the dashboard. OpenTofu cannot
   manage the bucket that stores its own state.
2. Create an R2 API token scoped to that bucket (Object Read & Write) and a
   Cloudflare API token for the resources managed here.
3. From the repo root, store the secrets (each prompts with hidden input):

   ```sh
   fnox set CLOUDFLARE_API_TOKEN
   fnox set TF_VAR_cloudflare_account_id
   fnox set AWS_ACCESS_KEY_ID
   fnox set AWS_SECRET_ACCESS_KEY
   fnox set TF_VAR_state_passphrase --generate
   fnox set TF_VAR_access_emails
   ```

   Losing `TF_VAR_state_passphrase` makes the state unreadable.

4. `cd infra && fnox exec -- tofu init`

## Day to day

```sh
fnox exec -- tofu plan -out=spar.tfplan
fnox exec -- tofu apply spar.tfplan
```
