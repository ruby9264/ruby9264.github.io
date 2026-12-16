# R // Moon Station

[Ruby’s portfolio](https://ruby9264.github.io/) brings together Business Computing, business analysis, research and digital solutions. It keeps the pixel-art Moon Station identity, with day/night themes, the MOCHI companion, keyboard navigation and reduced-motion settings.

The portfolio covers five connected interests: business analysis, project management, strategy, data analytics and UI/UX. Project work and experience show existing capabilities; the learning sections identify developing interests. [ExpressTics](https://expresstics.wasmer.app/) is the featured final-year ISP.

## Run locally

Requires Node.js 20.19+ and npm.

```sh
npm ci
npm run dev
```

| Command | Purpose |
| --- | --- |
| `npm run build` | Type-check and create the production site in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run typecheck` | Check TypeScript |
| `npm run test:contact` | Test the email backend without sending email |
| `npm run assets` | Regenerate the pixel-art icons and social card |

`/` is the portfolio, `/styleguide` contains the UI components, and other paths show the custom 404 page.

## Code and structure

The frontend uses React 18, TypeScript and Vite. Tailwind and CSS custom properties define the pixel UI and themes. GSAP and Lenis support motion, with simpler layouts when reduced motion is enabled. React Hook Form handles accessible form validation.

```text
src/
  data/                    Profile, projects, education, skills and copy
  components/sections/     Portfolio sections, case studies and evidence links
  components/pixel/        Buttons, fields, panels and icons
  components/mochi/        Pixel companion and its interaction states
  components/layout/       Navigation, settings and footer
  hooks/                   Theme, motion, scrolling and viewport behaviour
  lib/contact.ts           Browser client for the contact API
  routes/                  Home, styleguide and 404
  styles/                  Colours, typography, pixel art and motion
backend/
  worker.mjs               Email API for Cloudflare Workers
  worker.test.mjs          Validation, delivery and abuse-control tests
  wrangler.toml            Worker deployment and rate-limit settings
public/                    CV, icons, audio and other public assets
scripts/                   SEO, asset and CV generation
docs/DEPLOY.md             Frontend and email deployment instructions
```

## Update content and proof links

Most content is in `src/data/`:

- `profile.ts`: hero, contact details, social links and CV path.
- `interests.ts`, `skills.ts`, `exploring.ts`: areas of interest, current skills and learning.
- `projects.ts`: project cards, case-study text, live sites, code, reports and media.
- `education.ts`: degrees, diplomas, training and certificates.
- `experience.ts`, `languages.ts`: work history and language levels.

Every project, education entry, training entry and experience entry has a `links` array. Replace an empty `href` with a public URL or a file path. Empty links are hidden; they do not produce dead buttons. You can add as many labelled links as needed.

```ts
links: [
  { label: 'View certificate', href: '/media/power-bi-certificate.pdf' },
  { label: 'View achievement photos', href: 'https://your-public-media-link.example' },
]
```

Put local files in `public/media/`, then use `/media/filename.pdf` in the data. Shared Drive or other external links must allow visitors to view them. The link renderer supports HTTP(S) URLs and local public paths.

Sample links are already populated for every education, training and experience entry using `/media/sample-evidence.svg`. Empty project destinations use Ruby's GitHub profile image as a temporary preview; existing live websites and Figma prototypes are retained. Each placeholder has `sample: true`, which adds a visible `(sample)` label. Clicking opens an accessible popup on the same page with a blurred background and Close button. Media loads only when opened. Images display directly; PDFs and other pages use an embedded viewer. Figma links use its embed viewer. For sites that block embedding, the popup offers a full-page link in the same tab. Escape closes the popup and focus returns to its trigger.

To replace a sample, edit the entry's `href` in `src/data/education.ts`, `src/data/experience.ts` or `src/data/projects.ts`, then remove `sample: true` (or set it to `false`). For example:

```ts
{ label: 'View certificate', href: '/media/my-certificate.pdf' }
```

Case studies support `problem`, `research`, `analysis`, `solution`, `deliverables`, `evaluation` and `lessons`, in that order. Empty sections stay hidden. Add your own evaluation results and reflections when ready; the site does not invent outcomes. No unbuilt telecommunications study is listed as completed work.

## Downloadable CV

`public/Ruby-CV-2026.pdf` is the current downloadable CV. Replace this PDF directly to publish a new version. Alternatively, edit `scripts/generate-cv.py` and regenerate it from the CV content in that script; this overwrites the existing PDF:

```sh
python -m pip install reportlab
python scripts/generate-cv.py
```

The CV is a public download. The incomplete phone number supplied in the source text is omitted.

## Break Room email

The form posts to a separate Cloudflare Worker, which sends email through Resend to `rubytitanx@gmail.com`. Replying to that email addresses the visitor. API keys stay on the backend; visitors cannot choose the recipient. Validation, body limits, a honeypot, a minimum fill time and per-IP rate limiting help control abuse. Retry keys prevent duplicate provider sends for the same submission.

**Email setup is required for direct form delivery.** GitHub Pages hosts static files and cannot run the Worker. Until `VITE_CONTACT_ENDPOINT` is configured, the form offers an **Open email app** action that prepares a draft from the entered details. The visitor must send that draft in their email app; the website does not claim it was sent. With the endpoint configured, success appears only after the backend receives an email-service confirmation; this is not an inbox delivery receipt.

See [deployment instructions](docs/DEPLOY.md) for creating the Worker, setting the Resend secret and connecting the frontend. No production email credentials are included.

## Deployment

The GitHub Actions workflow builds and publishes `dist/` to GitHub Pages on pushes to `main`. It configures the site URL and base path, runs backend tests and generates SEO files. Set Pages to use **GitHub Actions** in the repository settings. Local source changes do not update the public website until deployed.
