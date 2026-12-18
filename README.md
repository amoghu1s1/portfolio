# [amoghu1s1.netlify.app](https://amoghu1s1.netlify.app/#home)

Personal portfolio, engineering blog, and media review archive for **Amogh Upasani**, built with Astro 7 and Tailwind CSS 4. Live at [amoghu1s1.netlify.app](https://amoghu1s1.netlify.app).

![amoghu1s1.dev homepage preview](public/images/preview.png)

## Features

- **Pixel-art shell:** Custom SVG wordmark, animated dusk horizon, sticky vertical nav rail, and live IST clock.
- **4 live themes:** Switch between `amber`, `crimson`, `blue`, and `mint` from the sidebar or by pressing `T`.
- **Interactive touches:** Cursor-tracking 2-DOF IK pixel arm on the footer and a hidden music synth (`nika` or 3x moon click).
- **Content collections:** Markdown blogs (GFM, callouts, tags, RSS), filterable media reviews, and synced GitHub projects.
- **Image frames:** Prose images automatically render in cyberdeck frames with a click-to-expand lightbox.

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
