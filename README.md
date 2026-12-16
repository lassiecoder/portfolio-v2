# lassiecoder · Portfolio

Personal portfolio of **Priyanka Sharma** ([@lassiecoder](https://github.com/lassiecoder)), SDE2 building mobile and web apps with React Native, React, Next.js, Vue and Astro.

**Live:** [lassiecoder.com](https://lassiecoder.com)

A hand-built static site: plain HTML, CSS and JavaScript with no framework and no build step for the page itself. It has light and dark themes, project pages, scroll animations, and a custom inspector-style cursor.

---

## Sections

### Hero

The name, a short intro with the main stack, a "Let's collaborate" button and social links. A dismissible bar above the nav links to the e-book. The theme toggle switches between light and dark with a circular reveal.

| Light | Dark |
| --- | --- |
| ![Hero, light theme](docs/screenshots/hero-light.webp) | ![Hero, dark theme](docs/screenshots/hero-dark.webp) |

On phones the hero stacks, and the photo grows to fill the space under the intro.

<img src="docs/screenshots/mobile-hero.webp" alt="Hero on a phone" width="320" />

### At a glance

Four stats that rise in one after another as they scroll into view, with the numbers counting up.

![Stats strip](docs/screenshots/stats.webp)

### Open source

Merged pull requests I've contributed to other projects (Expo, Expo Agent CLI, React Native Directory), loaded live from the GitHub API, latest first. The home section shows the latest five. `#/open-source` lists all of them, and each PR has its own page (`#/open-source/<owner>/<repo>/<number>`): status, who merged it and when, commits, files and +/− counts, the full description (why and how) and the files changed. Visitors only see merged PRs; open `/?me` once in your own browser to also list your open and draft ones (`/?me=off` to stop). Responses are cached in `sessionStorage` for 15 minutes, which keeps visitors well within GitHub's unauthenticated rate limit.

### Selected work

Nine projects with live previews (slideshows for projects with several screens), filterable by Mobile App, Web App and Open Source.

![Selected work](docs/screenshots/work.webp)

Each card opens a project page (hash route `#/work/<slug>`) with screenshots, the stack, highlights and links, plus more work to browse next.

![Project page, dark theme](docs/screenshots/project-page.webp)

### Experience

6+ years across four companies. Rows expand to show what I did there, and hovering a row on desktop shows a floating metric.

![Experience](docs/screenshots/experience.webp)

### Expertise

An accordion of five areas: mobile, web, auth and eKYC, release automation and AI integration. Each area lists where I've done it, with screenshots.

![Expertise](docs/screenshots/expertise.webp)

### Beyond code

The *AI + Gemini for Web Developers* e-book, a talk at Microsoft Bangalore, and the AWS re:Invent 2025 All Builders Welcome Grant.

![Beyond code](docs/screenshots/beyond-code.webp)

### Talks & events

Four events (the ones marked `home: true` in `events/data.js`), staggered along an asphalt road that draws itself in and weaves between the cards. "See all talks & events" opens `#/talks`, a view like the open source list: every talk, MC/hosting gig and event attended on a winding road timeline grouped by year, with filters and a photo viewer. On phones the home row becomes a swipeable row.

### `/connect`

A standalone link-in-bio page with every profile, the e-book, the collaboration form and email, sharing the portfolio's theme, toggle and cursor. (`/events` redirects to `#/talks`.)

### Contact

![Contact](docs/screenshots/contact.webp)

---

## Highlights

- **No framework, no bundler.** `index.html`, `styles.css` and `main.js` are served as they are.
- **Light and dark themes.** The theme follows the OS until the visitor picks one, and is applied before first paint so there's no flash.
- **Scroll reveals.** Each section has its own entrance (masked headings, staggered cards and rows, counting stats). They play once the section is well on screen, and are skipped for visitors who prefer reduced motion.
- **Inspector cursor.** On mouse and trackpad, a crosshair with DevTools-style brackets frames the hovered element and shows its size.
- **Responsive images.** WebP throughout, with `srcset` variants so each device downloads the size it shows.
- **SEO.** Open Graph and Twitter cards, JSON-LD structured data (Person, WebSite, ProfilePage, Book), a sitemap and `robots.txt`.
- **Analytics.** Firebase Analytics (GA4) and PostHog load after the page is idle, and only when their keys are configured.

## Project structure

```
index.html            Page markup: hero, stats, section shells, e-book bar, contact, footer
styles.css            All styles: tokens, light/dark themes, sections, responsive rules
main.js               Content data and rendering: PROJECTS, EXPERTISE, EXPERIENCE; interactions
events/               data.js (the event list) and timeline.js/.css (the #/talks timeline); /events redirects to #/talks
connect/              /connect link-in-bio page
analytics.js          Firebase + PostHog loader and event tracking
scripts/
  build-config.mjs    Writes firebase-config.js and posthog-config.js from environment variables
assets/               Images (WebP), icons, Open Graph image
docs/screenshots/     Screenshots used in this README
vercel.json           Build command and cache headers
sitemap.xml, robots.txt, site.webmanifest, favicon.svg
```

## Run locally

Any static file server works:

```sh
python3 -m http.server 8080
# then open http://localhost:8080
```

Analytics stay off unless their config files exist. To turn them on locally, add the keys to a `.env` file (see below) and run:

```sh
node scripts/build-config.mjs
```

## Editing content

Most content is data at the top of `main.js`:

| What | Where |
| --- | --- |
| Projects and project pages | `PROJECTS` |
| Expertise accordion | `EXPERTISE` |
| Experience rows | `EXPERIENCE` |
| Talks & events (home section and `#/talks`) | `events/data.js` (photos in `assets/events/`; the template is at the top of the file) |
| Open source | Nothing to edit: new PRs appear on their own. Hide a repo with `OSS_HIDE` |

The hero, stats, Beyond code and contact sections, the e-book bar, and the SEO metadata are in `index.html`.

## Analytics configuration

`scripts/build-config.mjs` reads these environment variables (Vercel project settings, or `.env` locally) and writes the git-ignored `firebase-config.js` and `posthog-config.js`. A provider whose values are missing stays off.

| Variable | Used for |
| --- | --- |
| `FIREBASE_API_KEY`, `FIREBASE_AUTH_DOMAIN`, `FIREBASE_PROJECT_ID`, `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`, `FIREBASE_APP_ID`, `FIREBASE_MEASUREMENT_ID` | Firebase Analytics (the `FIREBASE_` prefix is optional) |
| `POSTHOG_KEY`, `POSTHOG_HOST` (optional, defaults to US cloud) | PostHog |

## Deployment

Deployed on [Vercel](https://vercel.com). `vercel.json` runs `node scripts/build-config.mjs` as the build command, serves the repo root as the site, and sets cache headers for assets, CSS and JS.

## Contact

- Email: [lassiecoder@gmail.com](mailto:lassiecoder@gmail.com)
- [LinkedIn](https://www.linkedin.com/in/priyanka-s-b79401142/) · [GitHub](https://github.com/lassiecoder) · [Medium](https://medium.com/@lassiecoder) · [X](https://x.com/lassiecoder) · [YouTube](https://www.youtube.com/@lassiecoder)
