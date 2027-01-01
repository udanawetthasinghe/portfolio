# Portfolio of Udana Wetthasinghe

Static Astro 7 site in TypeScript with plain CSS. No UI framework and no server code.

## Rules for content

- `udana-profile.md` (local only, ignored by git) and Udana's own instructions are the only sources of facts. Never invent or guess anything.
- The GitHub repo is public. Never commit `udana-profile.md` or `CLAUDE.local.md`. Topics that must stay off the site are listed in `CLAUDE.local.md` (local only); read it before adding content.
- Never use em dashes in any text, including code comments and documentation.
- Photos in the repo: max 2000 px on the long side, sRGB, no metadata except the copyright "© Udana Wetthasinghe / Redwalk Photography", descriptive lowercase names, never stored twice.
- Links that may leave the site use `src/components/Link.astro`, which opens external ones in a new tab. Put external links in the `links` field of a content file, not in the body text.
- Red is an accent for the main button, links and small details only. Keep AA contrast in both themes.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Local site at http://localhost:4321 |
| `npm run check` | Type check |
| `npm run build` | Build to `dist/`; also validates all content |
| `npm run images` | Recreate the LinkedIn preview image and PNG icons |

Run `check` and `build` after every change.

## Structure

| Path | Content |
|---|---|
| `src/content/<collection>/` | One Markdown file per job, degree, certificate, project, article, publication, presentation, volunteering role or hike |
| `src/content/albums/<name>/` | One folder per album: `index.md` plus the photos |
| `src/content/site/` | JSON: `profile`, `skills`, `interests`, `research`, and `photo-strip` (paths of the "From my lens" photos) |
| `src/content.config.ts` | Field definitions. Unknown or missing fields fail the build |
| `src/lib/` | JSON loading and navigation (`site.ts`), dates and sorting (`format.ts`), album photos (`albums.ts`) |
| `src/pages/`, `src/components/`, `src/layouts/` | Pages, shared parts, page shell with SEO tags |
| `src/styles/global.css` | Colours, typography and shared styles |
| `photos/` | Portraits for Home and About, `about/`, `home-strip/` (strip photos that are in no album) and `hikes/` |
| `public/` | Files served as they are: icons and `og-image.jpg` |

`focus: [software]` and/or `focus: [infrastructure]` on a highlight, project, certificate or skill group moves it up and marks it in that CV view (`src/pages/cv/[...view].astro`). It never changes facts.

In YAML, put text that contains `: ` or starts with a quote inside quotes.

## Add a project

Create `src/content/projects/my-project.md`. Lower `order` comes first.

```md
---
title: My project
period: 2027 to present
order: 7
summary: One sentence about the project.
highlights:
  - text: Something it does
    focus: [software]
links:
  - label: Live site
    url: https://example.com
---
```

Required: `title`, `order`, `summary`.

## Add a hike

Create `src/content/hikes/my-hike.md`. The highest `sortYear` comes first; use decimals (2027.5) to order hikes within a year.

```md
---
title: My hike
years: Jun 2027
sortYear: 2027.5
duration: 2 days
links:
  - label: Blog post
    url: https://example.com
---

A short description.
```

Required: `title`, `years`, `sortYear`. Optional photos: save them in `photos/hikes/` and add a `photos:` list with `file:`, `alt:` and an optional `caption:` for each. Add `credit: © Udana Wetthasinghe` and the copyright metadata only to photos Udana took. They open in the lightbox.

## Add a photo album

Create the folder `src/content/albums/my-album/`, put the photos in it, and add `index.md`:

```md
---
title: My album
order: 5
description: One sentence about the album.
photos:
  - file: lake.jpg
    alt: Calm lake at sunset with pine trees on the shore
    caption: Optional text shown in the lightbox
---
```

Required: `title`, `order`, `description`. The `photos` list is optional: photos in the folder that are not listed are shown after the listed ones, with alt text made from the file name. The first photo is the album cover.
