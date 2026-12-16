# Deploy Moon Station

## Frontend: GitHub Pages

1. Push this project to the `ruby9264.github.io` repository.
2. In **Settings → Pages**, select **GitHub Actions** as the source.
3. The workflow runs email-backend tests, builds the site and publishes `dist/` on pushes to `main`.

The workflow gets `SITE_URL` and `BASE_PATH` from GitHub Pages. Direct SPA routes use the generated `404.html`. The contact endpoint is a public build variable; the email API key is a backend secret.

## Email: Cloudflare Workers + Resend

The Worker is deployed separately from the frontend. You need a Cloudflare account and a Resend API key. No email is sent by the automated tests.

### 1. Configure the sending service

Create a Resend account using `rubytitanx@gmail.com` and create a sending API key. The supplied `onboarding@resend.dev` sender supports sending to the email address associated with your Resend account. For other recipients or a custom sender, verify a domain and update `CONTACT_FROM` in `backend/wrangler.toml`. See [Resend sending documentation](https://resend.com/docs/api-reference/emails/send-email).

Keep `CONTACT_TO = "rubytitanx@gmail.com"` as the receiving inbox. `ALLOWED_ORIGINS` must list exact website origins, without paths or trailing slashes. The supplied production value is `https://ruby9264.github.io`.

### 2. Add the secret and deploy

From the repository root:

```sh
npx wrangler@4 login
npx wrangler@4 secret put RESEND_API_KEY --config backend/wrangler.toml
npx wrangler@4 deploy --config backend/wrangler.toml
```

Enter the API key at Wrangler’s prompt. Do not put it in a `VITE_` variable, source file or GitHub Pages artifact.

The deploy command prints a Worker URL such as `https://moon-station-contact.YOUR-SUBDOMAIN.workers.dev`. The form endpoint is that URL plus `/contact`.

The Worker allows five requests per IP per minute. Cloudflare rate limits are approximate and apply per location, not as a strict global quota. Change the rate binding’s namespace ID if `1001` is already in use for a different limit on your account. See [Cloudflare rate limiting bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).

### 3. Connect the portfolio

In GitHub, open **Settings → Secrets and variables → Actions → Variables** and add:

```text
VITE_CONTACT_ENDPOINT=https://moon-station-contact.YOUR-SUBDOMAIN.workers.dev/contact
```

Re-run the Pages workflow or push the changes. Vite reads this value at build time, so changing the variable requires rebuilding the frontend.

### 4. Verify a real message

Open the deployed Break Room, fill the form and send a message. Confirm it appears in `rubytitanx@gmail.com`, check spam if necessary, and verify Reply addresses the visitor. In Resend, check the email’s delivery status if it was accepted but did not arrive. Automated tests use a mocked email provider; they do not verify live inbox delivery.

## Local email development

1. Copy `backend/.dev.vars.example` to `backend/.dev.vars` and add your key.
2. Run `npx wrangler@4 dev --config backend/wrangler.toml --port 8787`.
3. Copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT=http://localhost:8787/contact`.
4. Run `npm run dev`, using one of the localhost origins listed in `.dev.vars`.

Local API requests send real email when a real key is supplied. Use `npm run test:contact` for checks that never send email. Local secret files, `.env.local` and Wrangler output are ignored by Git.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Form offers “Open email app” | Direct delivery is not configured. Set the public endpoint variable and rebuild Pages; visitors can send the prepared draft in their own email app meanwhile. |
| Submission returns 403 | Add the exact frontend origin to `ALLOWED_ORIGINS`, then redeploy the Worker. |
| Submission returns 429 | Wait one minute; the per-IP rate limit was reached. |
| Submission returns 502 | Check Resend credentials, sender verification, account recipient restrictions and quotas. |
| Submission returns 503 | Check the Worker secret, recipient/sender variables and rate-limit binding. |
| Site has missing assets | Check `BASE_PATH`; the Pages workflow configures this automatically. |

The Worker does not store a message database or log message bodies. Email content is processed by Cloudflare and Resend, and received in the configured inbox.
