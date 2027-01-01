# Portfolio

Personal website of Udana Wetthasinghe, built with [Astro](https://astro.build).

## Run it

Needs Node.js 22.23.4 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # type check
npm run build    # creates dist/
```

## Add photos

1. Export the photo as a JPG, at most 2000 px on the long side, **without location data**. This repo is public, so anyone can download the original file. In Lightroom, tick "Remove Location Info" when exporting.
2. Give it a descriptive name, for example `keila-waterfall.jpg`. The name becomes the alt text.
3. Copy it into an album folder: `nature`, `portraits`, `events` or `travel` in `src/content/albums/`.
4. Optional: open `index.md` in that folder to set the order, alt text and captions:

   ```yaml
   photos:
     - file: keila-waterfall.jpg
       alt: Keila waterfall in Estonia
       caption: Keila, Estonia
   ```

Smaller versions are created during the build. The first photo is the album cover.

**Hike photos:** save the photos in `photos/hikes/` and add this to the hike in `src/content/hikes/`. The caption is optional:

```yaml
photos:
  - file: my-hike.jpg
    alt: What the photo shows
    caption: Route and date
```

**"From my lens" strip** (Home and About): list the photos in `src/content/site/photo-strip.json`. Four fit best. Point to album photos instead of copying them.

## Edit content

Text lives in `src/content/`, one file per item. See [CLAUDE.md](CLAUDE.md) for how to add a project, a hike or an album.

After changing the name, headline or standing photo, run `npm run images` to update the LinkedIn preview image.

## Deploy

Works on the free plans of Cloudflare Pages and Vercel. Connect the GitHub repo and use:

| Setting | Value |
|---|---|
| Framework | Astro |
| Build command | `npm run build` |
| Output folder | `dist` |
| Environment variable | `SITE_URL` = your public address, for example `https://example.com` |

`SITE_URL` makes the LinkedIn preview image and search engine links point to the right address.
