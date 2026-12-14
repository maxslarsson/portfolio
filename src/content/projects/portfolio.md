---
title: "Portfolio"
seoTitle: "Portfolio Site: Astro on Cloudflare"
seoDescription: "How this site is built: static Astro and Tailwind on Cloudflare, with a Nix dev environment, CI checks and Renovate keeping dependencies current."
summary: "This site: a small static Astro site deployed to Cloudflare."
intro: "The site you are on now: a small static Astro site on Cloudflare, set up so that adding a project means writing one text file, and so that it keeps its own software up to date and checks every change before it goes live."
order: 5
date: 2026-10-21
thumbnail: ../../assets/thumbnails/portfolio.png
tags:
  - Astro
  - Tailwind
  - Cloudflare
demoUrl: https://maxlarsson.dev
repoUrl: https://github.com/maxslarsson/portfolio
hero:
  type: image
  src: ../../assets/portfolio-home.png
  alt: "The home page of this site, with a round photo of Max Larsson next to the heading \"Hello, I am Max Larsson\" and a short bio below it, on a black background with stars."
---

I wanted somewhere to write about projects at more length than a resume bullet allows, and I wanted it to load fast and stay easy to change.

It is built with [Astro](https://astro.build) and styled with Tailwind. Every page is rendered to static HTML at build time and served from Cloudflare. Each project is a Markdown file in a content collection with a typed schema, which means adding one is a matter of writing a file and committing it. Images are resized and converted to WebP during the build.

The development environment is a Nix flake, so the same tools are available on any machine with one command. The flake does not pick versions itself. It reads the Node version from `.node-version`, and pnpm switches itself to the version in the `packageManager` field of `package.json`. CI reads the same two places, so there is one source of truth for each version and changing it changes it everywhere at once.

CI is a GitHub Actions workflow that runs on every pull request and every push to `main`. It installs all dependencies from the lockfile, type-checks the entire site, and runs a full build.

Dependencies are kept current by [Renovate](https://docs.renovatebot.com). Minor and patch updates are proposed once they have been out for a week, and merged automatically as soon as CI passes. Security fixes skip the wait. When a vulnerability alert comes in, the fix is proposed right away and merged as soon as CI passes. Major versions always wait for me.
