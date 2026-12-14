---
title: "My portfolio site, built with Astro"
summary: "How this site is built: static Astro on Cloudflare, MDX pages with charts, PostHog analytics, and a preview of every branch before it ships."
intro: "The site you are on now: a small static Astro site on Cloudflare, set up so that adding a project means writing one text file, and so that it keeps its own software up to date and checks and previews every change before it goes live."
order: 5
date: 2026-10-21
thumbnail: ../../assets/thumbnails/portfolio.png
tags:
  - Astro
  - MDX
  - Highcharts
  - PostHog
  - Cloudflare
repoUrl: https://github.com/maxslarsson/portfolio
hero:
  type: image
  src: ../../assets/portfolio-home.png
  alt: "The home page of this site, with a round photo of Max Larsson next to the heading \"Hello, I am Max Larsson\" and a short bio below it, on a black background with stars."
---

I wanted somewhere to write about projects at more length than a resume bullet allows, and I wanted it to load fast and stay easy to change.

It is built with [Astro](https://astro.build) and styled with Tailwind. Every page is rendered to static HTML at build time and served from Cloudflare. Each project is a Markdown or MDX file in a content collection with a typed schema, which means adding one is a matter of writing a file and committing it. Images are resized and converted to WebP during the build. Each one comes in several widths, and a phone downloads a narrow one instead of the 3,600-pixel original.

Search for "Max Larsson" and you get a Swedish footballer and a few other Max Larssons. To help search engines tell us apart, every page carries JSON-LD, the structured data they read. On the home page it describes me, and on each project page it names me as the author and links the project's repository. The build writes a sitemap too.

## Project pages

The frontmatter at the top of each file holds the title, the intro, the tags, and an optional hero, which is either an image or a short video. The schema checks it at build time, so a hero without alt text fails the build instead of going live. A hero video is muted and loops, and it plays on its own only if your system does not ask for reduced motion.

Pages with three or more sections, like this one, get a row of links under the intro. It sticks below the header as you scroll and highlights the section you are reading.

## Charts in MDX

Most pages are plain Markdown. The [Flick](/projects/flick/) and [embedded Linux](/projects/embedded-linux/) pages are MDX, which is Markdown that can import components and use them like HTML tags. That is how they get charts. The embedded Linux page puts `<FlashChart />` right after the paragraph about the board's flash, and the Flick page puts `<FlickPipelineChart />` after the description of its compiler. Each chart is an Astro component with its own bars or nodes, tooltips, and caption. The page only writes the tag, and a misspelled tag fails the build.

The charts are drawn with [Highcharts](https://www.highcharts.com). Each component works out its chart's options at build time and writes them into the page as JSON, and a short script hands them to Highcharts in the browser. Highcharts loads only on pages that have a chart, and the extra modules for the Flick pipeline diagram load only on that page. A chart reserves its height before it draws, so the text below it does not jump. Without JavaScript you see only the caption, and the text around each chart already says what it shows.

MDX also lets a table cell or a sentence be an expression, like `{mib(size["2026–27"].kernel)}`. The embedded Linux page prints every image size this way. The table, the sentences, and both charts read the sizes from one TypeScript file and print them with one formatter, so they cannot disagree.

## Analytics

[PostHog](https://posthog.com) records page views, plus a handful of events: which project card you open, which contact link you click, whether you jump to a section or pause a video, and which parts of a chart you hover over. The events on project pages are listed with their properties in one TypeScript interface. A misspelled event name fails the type check instead of quietly starting a new event in PostHog. PostHog also reports JavaScript errors that nothing caught. I would rather hear about a broken page from PostHog than from a visitor.

## How changes ship

The development environment is a Nix flake, so the same tools are available on any machine with one command. The flake does not pick versions itself. It reads the Node version from `.node-version`, and pnpm switches itself to the version in the `packageManager` field of `package.json`. CI reads the same two places, so there is one source of truth for each version and changing it changes it everywhere at once.

CI is a GitHub Actions workflow that runs on every pull request and every push to `main`. It installs all dependencies from the lockfile, type-checks the entire site, and runs a full build.

Cloudflare builds every push. A push to `main` goes live at maxlarsson.dev, and a push to any other branch gets its own copy at `<branch>.preview.maxlarsson.dev`. I can open a change on my phone, or send the link to someone, before it reaches the real site. Cloudflare marks previews on workers.dev as noindex but not previews on a custom domain, so a `_headers` file adds `X-Robots-Tag: noindex` to every preview.

Dependencies are kept current by [Renovate](https://docs.renovatebot.com). Minor and patch updates are proposed once they have been out for a week, and merged automatically as soon as CI passes. Security fixes skip the wait. When a vulnerability alert comes in, the fix is proposed right away and merged as soon as CI passes. Major versions always wait for me.
