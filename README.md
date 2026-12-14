# amoghu1s1.dev

Personal portfolio, engineering blog, and media review archive for **Amogh Upasani**, built with Astro 7 and Tailwind CSS 4. Live at [amoghu1s1.netlify.app](https://amoghu1s1.netlify.app).

![amoghu1s1.dev homepage preview](public/images/preview.png)

## Design & Features

- **Pixel-art shell & horizon:** Stepped `AMOGH_` pixel wordmark (`HeroLogo.astro`), Sun Pirates emblem (`BrandIcon.astro` + dynamic tab favicon), sticky `Contents` vertical navigation rail (`VerticalNav.astro`), live `Asia/Kolkata` pixel clock (`Header.astro`), and an animated pixel dusk horizon (`HeroHorizon.astro`) with twinkling stars, rotating windmill, water shimmer, and staggered lightning.
- **4 live switchable palettes:** `amber`, `crimson`, `blue`, and `mint` controlled via `SITE_THEME` in `src/layouts/Base.astro`, the theme dock in the sidebar, or pressing `T`, persisted in `localStorage` across Astro View Transitions and recoloring every SVG, card, and favicon in lockstep.
- **Footer 2-DOF IK pixel arm (`FooterArm.astro`):** Analytical Law-of-Cosines inverse kinematics on a `180x76` pixel canvas (`TRACK`, `WELD` with cooling sparks, `SALUTE` on `back to top`, `SCAN` with laser cone when idle, and `SYNC` on audio).
- **Interactive audio easter egg:** Click the moon three times or type `nika` anywhere outside form inputs to trigger beat-synced horizon visuals and either `public/audio/drums-of-liberation.mp3` (optional local track) or a built-in 4-channel 16-bit Web Audio synth.
- **Content collections:**
  - **Projects:** Curated highlights plus synced public GitHub repositories (`scripts/fetch-gh.mjs` -> `src/data/github.json`).
  - **Blogs:** GFM, Obsidian callouts (`> [!note]`, `[!tip]`, `[!warning]`, `[!success]`), Shiki code blocks with copy buttons, tag pages (`/tags/<tag>/`), draft filtering in production builds, and `/rss.xml`.
  - **Reviews:** Category-filtered Anime, Game, and Movie cards with optional long-form review pages.
- **Cyberdeck image monitor frames & lightbox:** Prose Markdown images automatically wrap in `.cyber-frame` monitor bezels with `EXPAND` lightbox support.

## Commands

```bash
npm install        # install dependencies
npm run dev        # start local dev server
npx astro check    # run Astro & TypeScript diagnostics
npm run build      # sync content, build static site + sitemap into dist/
npm run preview    # preview production dist/ locally
npm run gh:fetch   # refresh GitHub repos snapshot in src/data/github.json
```

## Project Structure

```text
public/
  favicon.svg
  fonts/dm-sans.woff2
  images/preview.png
  robots.txt
scripts/
  fetch-gh.mjs               # fetches & sanitizes public repos via GitHub API
src/
  components/                # BrandIcon, Header, HeroLogo, HeroHorizon, VerticalNav, FooterArm
  content/
    blogs/*.md               # engineering posts & essays
    projects/*.md            # curated project cards & writeups
    reviews/*.md             # anime, game, and movie reviews
  data/github.json           # synced GitHub profile & repository metadata
  layouts/                   # Base.astro, BlogPost.astro
  pages/                     # /, /projects/, /blogs/, /reviews/, /tags/, /about/, /404, /rss.xml
  styles/global.css          # theme palettes, layout shell, cyberdeck components
  utils/content.ts           # sorting, date formatting, tag slugifier, reading time
```

## Authoring Content

Collections are defined in `src/content.config.ts`:

- **Blogs (`src/content/blogs/*.md`):** `title`, `date`, optional `dek`, `tags`, `draft`, `description`
- **Projects (`src/content/projects/*.md`):** `name`, `description`, optional `stack`, `tags`, `status` (`wip` | `active` | `archived`), `featured`, `order`, `repo`, `demo`
- **Reviews (`src/content/reviews/*.md`):** `title`, `category` (`anime` | `game` | `movie`), `rating` (`0..10`), `date`, `note`, optional `genre`, `creator`, `year`, `cover`, `favorite`

### Markdown Image Frame Flags

Use standard Markdown `![Caption](/images/shot.png "Optional Label | flag1 | flag2")`:

- `clean` / `no-scan`: hide CRT scanlines
- `no-brackets`: hide corner viewfinder brackets
- `minimal`: hide top bezel bar
- `no-caption`: hide bottom caption text
- `no-zoom`: disable lightbox click-to-expand
- `pixel`: enable `image-rendering: pixelated`
- `sm` / `md` / `wide`: width presets (`420px`, `580px`, breakout)
- `raw`: opt out and render a plain unframed `<img>`
- Wrap two Markdown images in `<div class="media-grid">...</div>` for a 2-up grid.

## AI Disclosure

> [!NOTE]
> The codebase, pixel-art SVGs, animations, theme system, and interactive features for this site were built with AI coding assistance. Site direction, design references, project curation, and written essays/reviews are my own.

## Credits

Design references drawn from [Fazuh](https://fazuh.com/#about) (shell & vertical rail), [Rohith](https://rohith.net/reviews/) (media reviews index), and [Datavorous](https://datavorous.com/writing/unvibecodable/) (long-form blog typography).
