# R // Moon Station

[Ruby’s portfolio](https://ruby9264.github.io/) brings together Business Computing, business analysis, research and digital solutions. Its glass interface uses rounded translucent surfaces, soft shadows and smooth typography in the original cream, teal, sage and amber palette. Moon Station artwork, day/night themes, the MOCHI companion, keyboard navigation and reduced-motion settings are retained.

The main career direction is business and systems analysis and project management, with data analysis and functional consulting identified as developing pathways. “Beyond my core focus” covers UI/UX and international ICT/business education interests. Project work and experience show existing capabilities; [ExpressTics](https://expresstics.wasmer.app/) is the featured final-year ISP. The project deck supports horizontal swipes, mouse dragging, arrow keys and buttons while allowing vertical page scrolling.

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

The frontend uses React 18, TypeScript and Vite. Tailwind and CSS custom properties define the UI and themes; `src/styles/glass.css` provides the current glass treatment over the existing component styles. `useScrollReveal.ts` uses GSAP ScrollTrigger for smooth section reveals, with Lenis for smooth scrolling. The hero's `Stardust.tsx` canvas responds to pointer movement and taps, scales its particle count to the viewport, and pauses off screen or in background tabs. Reduced motion disables scroll reveals and keeps the dust static. React Hook Form handles accessible form validation.

Action buttons use a frosted face, expanding glow backplates and a diagonal hover reflection, adapted from the [FreeFrontend glowing glass button reference](https://freefrontend.com/code/2026-09-16-glowing-neon-glassmorphism-buttons-in-css/). The shared `PixelButton` component keeps the site's amber, sage and teal colours and supports keyboard focus, touch, disabled/loading states and reduced motion. Its `.pxbtn` styles live in `src/styles/glass.css`.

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
- `skills.ts`, `exploring.ts`: current skills, tool logos and related design/education interests. Edit the `links` in `exploring.ts` to replace the teaching portfolio samples with your PDFs; the UI/UX card links to Behance.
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

Education, training and experience entries link to local evidence in `public/media/` where available. Remaining placeholders, including the WEBTS diploma link, use `/media/sample-evidence.svg`; an empty `href` hides a link until its evidence is ready. Empty project destinations use Ruby's GitHub profile image as a temporary preview; existing live websites and Figma prototypes are retained. Each placeholder has `sample: true`, which adds a visible `(sample)` label. Clicking opens an accessible popup on the same page with a blurred background and Close button. Media loads only when opened. Images display directly; PDFs and other pages use an embedded viewer. Figma links use its embed viewer. For sites that block embedding, the popup offers a full-page link in the same tab. Escape closes the popup and focus returns to its trigger.

To replace a sample, edit the entry's `href` in `src/data/education.ts`, `src/data/experience.ts` or `src/data/projects.ts`, then remove `sample: true` (or set it to `false`). For example:

```ts
{ label: 'View certificate', href: '/media/my-certificate.pdf' }
```

Case studies support `problem`, `research`, `analysis`, `solution`, `deliverables`, `evaluation` and `lessons`, in that order. Empty sections stay hidden. Add your own evaluation results and reflections when ready; the site does not invent outcomes. No unbuilt telecommunications study is listed as completed work.

## Artwork and tool logos

Project covers in `public/media/projects/` are original concept illustrations generated for this portfolio with OpenAI image generation and optimised as WebP. They represent each project's subject rather than screenshots of its actual interface. Change `cover` and `coverAlt` in `src/data/projects.ts` to replace them. Covers preserve a 16:9 layout, load lazily and allow touch dragging on the cards.

Tool SVGs are stored locally in `public/media/skills/`, so no external icon service is required at runtime. Most come from [SVG Logos through Iconify](https://github.com/iconify/icon-sets/blob/master/json/logos.json) (CC0); the Canva mark comes from [Devicon](https://github.com/devicons/devicon) (MIT, notice included beside the asset), and the diagrams.net mark from [Simple Icons](https://github.com/simple-icons/simple-icons) (CC0). Microsoft Office and Google Workspace use their parent-company marks. Brand names and marks identify the tools; general capabilities retain category glyphs.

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
