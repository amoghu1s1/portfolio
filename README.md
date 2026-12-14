# amoghu1s1.dev - personal site

midnight-indigo & warm-amber personal portfolio, blog, and media reviews. built with astro + tailwind.

## dev
npm install
npm run dev

## build & check
npx astro check
npm run build
npm run preview

## refresh github data
npm run gh:fetch

## content
- blogs:    src/content/blogs/*.md    (frontmatter: title, dek, date, tags, draft, description)
- projects: src/content/projects/*.md (frontmatter: name, description, stack, tags, status, featured, order, repo, demo)
- reviews:  src/content/reviews/*.md  (frontmatter: title, category [anime|game|movie], genre, rating, creator, year, date, note, cover, favorite)

callouts in markdown: > [!note] / [!tip] / [!warning] / [!success]
highlighted phrases: <span class="markline">...</span> and <aside class="note-aside">...</aside>
