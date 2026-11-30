# YouCity

Immersive urban rides with local radio. The core experience remains static and
does not require a database or login; the optional Comment Assistant uses
Cloudflare Pages Functions only when its server-side API secrets are
configured. See [`docs/comment-assistant.md`](docs/comment-assistant.md).

The radio panel also supports user-triggered current-song detection and
YouTube music-video matching when the selected station publishes ICY metadata;
see [`docs/radio-browser-integration.md`](docs/radio-browser-integration.md).

The catalog currently includes 248 cities. Each city exposes only the `Drive`, `Bike`, `Walk`, `Beach Walk`, and `Drone` modes that have a valid video; the world map uses static city-center coordinates and links to the catalog's YouTube videos.

The canonical city, video and radio source is `data/catalog.json`. Run
`npm run catalog:build` after editing it to validate the records and regenerate
the browser asset `src/catalog/catalog.mjs`. Comment templates live in
`data/comment-templates.mjs` and are also deterministic local data.

## Run locally

For the quick interactive preview, serve the project root:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`. This preview runs without Consent Mode and
Google Tag Manager: the shared snippets in `partials/` are injected only by the
build, through `<!-- @include name -->` markers.

To preview the same SEO output that will be deployed to Cloudflare Pages:

```bash
node scripts/build-static.js
node scripts/seo-check.js
python3 -m http.server 4174 --directory dist
```

Validate the audited Drone catalog before publishing:

```bash
node scripts/validate-drone-catalog.js
```

The Comment Assistant MVP is documented in
[`docs/comment-assistant.md`](docs/comment-assistant.md). It adds the tool to
the existing application and requires only the server-side YouTube metadata
secret; comments are generated locally from standard templates.

The static preview does not execute Pages Functions. To test current-song
detection and YouTube matching locally, configure `YOUTUBE_API_KEY` in an
untracked `.dev.vars` file and run the Cloudflare Pages development command
described in [`docs/comment-assistant.md`](docs/comment-assistant.md).

Open `http://localhost:4174`. The generated city file is available at
`http://localhost:4174/city/sao-paulo.html`; Cloudflare Pages also serves it at
the extensionless URL `/city/sao-paulo` after deployment.

## Deployment

For a direct static upload, publish `dist/` after running the SEO build:

```bash
SEO_SITE_URL=https://your-domain.example node scripts/build-static.js
node scripts/seo-check.js
```

Cloudflare Pages configuration:

- Root directory: `/`
- Build command: `node scripts/build-static.js`
- Output directory: `dist`
- Production environment variable: `SEO_SITE_URL=https://your-real-domain.example`

GitHub Pages is also supported through [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml).
After pushing the repository, enable **Settings → Pages → Source: GitHub Actions**. The workflow builds
the same static output with Node.js 24 and deploys it automatically on every push to `main`.

The build creates the home page, one crawlable `/city/<city-slug>` page per city, the static `/blog/` listing and published `/blog/<slug>` articles, `robots.txt`, `sitemap.xml`, `404.html`, `_headers`, and `_redirects`. It also publishes the map coordinate/provider configuration and the empty travel-recommendation hooks. The production default is `https://youcity.app`; set `SEO_SITE_URL` when building another environment. See [docs/SEO.md](docs/SEO.md) for the release checklist and [docs/blog.md](docs/blog.md) for editorial publishing.

For other static hosts, upload the generated `dist/` directory rather than the source files directly.

## Media

Videos are embedded from YouTube, the world map uses Leaflet with OpenStreetMap tiles, and radio stations are public external streams. City-specific stations are sourced from Radio Browser's directory and stored in the canonical catalog. Current-song detection and YouTube matching are optional, user-triggered server-side integrations; they require a deployed Pages Function and `YOUTUBE_API_KEY` for the YouTube search. The experience depends on an internet connection and source availability. Browsers may require an initial click before playing audio.

Map tiles and travel links are configured in `src/features/map/map-config.mjs` and
`affiliate/affiliate-config.js`. DiscoverCars is catalog-driven; see
[`docs/discovercars-integration.md`](docs/discovercars-integration.md) for the
official sitemap update process and review rules. Other travel providers remain
unconfigured until their approved public affiliate URLs/IDs are added.
See [`docs/affiliate-architecture.md`](docs/affiliate-architecture.md) for the
provider contract and rollout model.

The cover image in `assets/hero-saopaulo.webp` was created specifically for the project and remains local.

## Daily social posts (Facebook)

The social publisher picks a random catalog city 4 times a day and posts
it to the configured Facebook page with a real-photo card (feed
1080×1350 + story 1080×1920, photos via Wikipedia, credited on card
and caption). It mirrors the Imovue publisher: slot grid,
idempotency, anti-duplicates, weighted draw and history in
`social/published.json`. See [`docs/SOCIAL_PUBLISHER.md`](docs/SOCIAL_PUBLISHER.md).

```bash
pip install -r requirements-social.txt
python tools/social/post_daily.py --all --dry-run
```

The `WORLD` page ships disabled; publishing requires the
`FB_SYSTEM_USER_TOKEN` secret (see the doc above).
