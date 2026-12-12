# Seniorz Dev website

Next.js 13.3 (Pages Router) · React 18 · GSAP + ScrollTrigger · React Three Fiber (hero robot) · self-hosted Sora + Inter · plain CSS.

## Run it (Windows, macOS, Linux)

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm run start
```

> The contact form uses an API route (`/api/contact`), so deploy to a Node host (Vercel, a VPS, etc.). A static export will not work.

## Configuration (`.env.local`, see `.env.example`)

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL, used for canonical links, sitemap, robots and Open Graph. Defaults to `https://seniorzdev.com` (**assumed, please confirm**). |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Enables real delivery of contact-form messages through [Resend](https://resend.com). All three are required. |

**Contact form behaviour:** the form validates on the client and again on the server. If the three email variables are not set, the API returns an error and the form tells the visitor the message was **not** sent (with a direct email fallback). Success is shown only after the email provider accepts the message. A honeypot field and a small in-memory rate limit reduce spam (use a shared store for the rate limit if you run multiple server instances).


## The Seniorz robot (hero)

The hero shows a real-time 3D mascot rendered from a genuine GLB model.

| Piece | Where |
| --- | --- |
| Model generator (Three.js geometry + PBR materials, exported with GLTFExporter) | `scripts/generate-robot.mjs` |
| Compiled asset (meshopt-compressed, ~200 KB, 69 nodes, named rig) | `public/models/seniorz-robot.glb` |
| R3F scene: lighting, animation, logo texture | `src/components/home/RobotScene.jsx` |
| Lazy loading, capability checks, fallback | `src/components/home/RobotHero.jsx` |
| Static fallback (a real render of the same model) | `public/images/robot-poster.webp` |

Rebuild the model after editing the generator: `npm run robot:build`.

**Honest note:** the model is authored procedurally in code (no Blender/artist sculpt), so it is a clean, stylised mascot rather than a hand-modelled hero character. If you commission a sculpted model later, export it as GLB with nodes named `Head`, `EyeL`, `EyeR`, `ArmL`, `ArmR`, `ForearmL`, `ForearmR`, `Chest`, `ChestLogo` and drop it in at the same path; the animation code will pick it up. The chest logo is applied at runtime from `public/images/icon-512.png`.

**Animation:** gentle float and breathing, head follows the pointer (fine-pointer devices only), pulsing eyes with occasional blinks, arm sway, an entrance rise on load, and a small scroll parallax on the stage. No continuous spinning.

**Performance and fallbacks**
- three.js / R3F / the GLB are a separate lazy chunk, loaded only after first paint and idle, so the poster (LCP) is never blocked. Homepage first-load JS is ~140 kB.
- Device pixel ratio is capped at 1.75; rendering pauses when the hero is off-screen or the tab is hidden; reflections use procedural lights (no HDR download).
- The static poster is used (and the 3D chunk is never fetched) when the user prefers reduced motion, has Data Saver on, reports 2 or fewer CPU cores or 2 GB or less memory, or WebGL is unavailable. An error boundary keeps the poster if anything fails.
- On phones the robot sits above the heading at a compact size.

## Images

Originals are preserved untouched in `assets-source/originals/` (not served). Optimised versions are generated into `public/images/optimized/` by `npm run images:build` (`scripts/optimize-images.mjs`): correct-ratio crops (never stretched), downscale only, gentle exposure/contrast/saturation grading (branded renders barely touched, light stock photos pulled toward the navy palette), sharpening only where actually downscaled, WebP output. Brand treatment (navy gradient overlay) is done in CSS so it stays adjustable.

Image usage: services use seven different images (branded workstation, branded phone UI, a robot close-up render, branded dashboard laptop, UI wireframe stock, e-commerce app stock, analytics stock); intro, why-us, about and technology sections use the branded team and banner renders; the portfolio uses the studio's own branded UI designs inside browser and device mockups, labelled **Concept preview** (they are not client projects).

Next.js image optimisation is restricted to WebP (see `next.config.js`): on-demand AVIF encoding stalled badly on a single-core test machine.

## Active routes

| Route | Purpose |
| --- | --- |
| `/` | Home: hero, intro, services, why us, technology, process, interface concepts, collaboration, CTA |
| `/services` | Seven services in detail, each with its own image; each links to the contact form with the service preselected |
| `/about` | Company story, values, process |
| `/projects` | Studio interface concepts in browser/device mockups, labelled as concepts until verified case studies are added |
| `/contact` | Validated contact form + direct contact details |
| `/404` | Custom not-found page |
| `/api/contact` | Form endpoint |
| `/sitemap.xml`, `/robots.txt` | Generated from `src/data/site.js` |

## Structure

```text
pages/            routes, _app, _document, api/contact, sitemap/robots
src/components/   layout/ (Header, Footer, Layout) · home/ (sections) · common/ (shared UI, form, SEO)
src/data/site.js  ALL company details, nav, services, process, tech, placeholders
src/hooks/        useMotion (GSAP), useScrolled, useIsomorphicLayoutEffect
src/utils/        validate.js (shared client/server validation)
styles/globals.css  design tokens + all styles
public/           logo, favicon, robot GLB + poster, optimised images
assets-source/    untouched original images and the robot close-up render
scripts/          generate-robot.mjs, optimize-images.mjs
```

To change copy or contact details, edit `src/data/site.js`.

## Cleanup report

**Original project:** 33 files in `/pages` (6 alternative homepages + 6 one-page variants, shop, product, pricing, team, team-details, blog, blog-standard, blog-details, faqs, project-list, project-details, service-details, service-details2, plus about/services/projects/contact/404), a demo `hello.js` API route, ~30 template components (7 footers/headers variants, sidebar, preloader, nice-select, video popup, image lightbox…), 42 MB of assets, Bootstrap/Font Awesome/Flaticon/Slick/Animate/Magnific CSS and 13 npm dependencies.

**Audit finding:** the real navigation only reached About, Contact, Services, Projects (to `project-details`) and Blog (to `blog-details`). The demo homepages were only referenced from a dead mobile "Home" submenu, and shop, pricing, team and FAQ pages were unreachable.

**Removed and why**

- All 12 demo/one-page homepages, shop, product-details, pricing, team, team-details, faqs, project-list, service-details2: unreachable template pages.
- blog, blog-standard, blog-details, project-details, service-details: contained lorem ipsum / invented template posts and projects. Rebuilt as honest `/projects` and per-service sections.
- Fake or unverifiable content: "1520+ global clients", counters, testimonials, template team members, $18.3 pricing plans, Ygency title and footer (`support@gmail.com`, `+000 123…`), placeholder social links.
- Demo API route (`hello.js`), preloader (delayed every page by 1.5 s), sidebar, nice-select, WOW.js.
- Entire legacy asset tree (Bootstrap, Font Awesome, Flaticon, Slick, Animate, Magnific CSS/fonts, SASS sources, ~150 template images): 42 MB → under 1 MB.

**Dependencies removed:** `@next/font`, `react-bootstrap`, `react-circular-progressbar`, `react-countup`, `react-nice-select`, `react-player`, `react-slick`, `react-visibility-sensor`, `swiper`, `wowjs`.
**Added:** `gsap` (single animation library), `lucide-react` (tree-shaken icons), `sharp` (Next image optimisation), `@fontsource-variable/sora` and `/inter` (self-hosted fonts, no render-blocking Google Fonts request).

**Preserved:** logo (trimmed and reused; favicon/OG derived from it), both custom Seniorz hero renders, the contact emails and phone from the original contact page, existing service copy themes (web, mobile, custom solutions, SEO, design).

**Consolidated:** 7 header/footer variants → one `Header` and one `Footer`; five repeated card/section markups → shared `ServiceCard`, `ProjectCard`, `SectionHeading`, `CtaBanner`, `PageHero`; all business copy lives in `src/data/site.js`.

## Verification performed

Run on Linux with Node 22 (not on Windows):

- `npm install` and `npm run build`: succeeded, no errors or warnings.
- `next start`: all 5 pages + 404 + sitemap + robots return the expected status; every internal link found on those pages resolves.
- Headless Chromium at 1440, 360 and 320 px: no horizontal overflow, no broken images, no console or page errors (other than the intentional 404 test URL).
- Interactions tested: mobile menu open/close/Escape/route-change, services dropdown (click and Escape), sticky header state, active-link indication, service preselection on the contact form, client validation messages, and the API's validation / not-configured / honeypot responses.

## Known limitations and items to confirm

- **Security: upgrade Next.js before going live.** The project keeps your original pin (`next@13.3.0`), but `npm install` reports that this version has a known security vulnerability (see the advisory link npm prints). I did not change the framework version as part of this redesign, and the upgrade was not tested here. Plan a bump to a patched release and re-run `npm run build`.

- **Not tested:** Windows, Safari/Firefox, real email delivery (needs your Resend key), keyboard-only/screen-reader audit beyond the basics built in, Lighthouse/Core Web Vitals. No scores are claimed.
- **Concept previews, not case studies:** the portfolio shows the studio's branded UI designs. Replace or extend `PROJECTS` in `src/data/site.js` with verified client work when available. The low-resolution originals (374 px) look soft on high-DPI screens.
- **Stock photography:** several reused images (UX wireframes, e-commerce app, analytics tablet) are generic stock from the original template. Confirm licensing, or swap in your own.
- **3D not tested on real GPUs or Safari/Firefox:** it was verified with software WebGL in headless Chromium (1 fps), so real-device frame rates, thermal behaviour and low-end phones are unmeasured.
- **Verify:** phone number (`+92 300 1234567` looks like a placeholder), the technology list, and the site URL.
- **Social links** are omitted because no real profile URLs exist. Add them to the footer when available.
- Organization structured data uses only verified facts (name, email, country). Add address/phone/sameAs once confirmed.
- Reduced-motion users get all content with no scroll animation; a short CSS page fade is also disabled.
