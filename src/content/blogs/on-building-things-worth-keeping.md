---
title: On Building Things Worth Keeping
dek: Finish the weird little tool. Keep it boring. Let it stay.
date: 2026-12-13
tags: [writing, building, tools]
draft: false
description: "Why finishing small, slightly rough tools beats starting big, perfect ones: notes on building software meant to be kept, not just shipped."
---

Most of my repositories began as weekends. A voice-note problem that annoyed me
every week. A tiny HTTP server I wanted to understand from the socket up. A
portfolio I kept meaning to rebuild "properly." The graveyard version of this
story is familiar: seven half-built frameworks, none of them good enough to
use, all of them waiting for the version where I finally do it right.

The tools that survived turned out to be the embarrassing ones. The
drag-and-drop transcriber with almost no UI. The deliberately small Go server
whose whole job is to teach me `net/http` by being slightly wrong in
interesting ways. Neither would survive a code review by an enthusiast. Both
<span class="markline">actually get used</span>, which is the only metric that
ever mattered.

## Finished beats impressive

There is a specific kind of procrastination that dresses itself up as taste.
It says the fonts are wrong, the stack is dated, the README needs diagrams.
Meanwhile the unglamorous script in the corner directory quietly does the job
every single week, because it was finished on a Tuesday night instead of being
perfected in a someday-ship week that never arrives.

> [!note]
> The test for a tool worth keeping is not whether it impresses anyone. It is whether future-you, tired and slightly annoyed, opens it and gets the thing done in under a minute.

I have started keeping a private rule: a tool is allowed to be ugly exactly
once, at birth. After that it earns maintenance by being useful, not by being
beautiful. Most of what I keep fails every aesthetic review I would give it,
and passes the only review that matters: does it still run, offline, with no
setup, six months later?

<aside class="note-aside">
Marginal note: "boring technology" is not a compromise. It is the entire
strategy. Boring stacks get patched, boring tools get kept, and kept tools
compound.
</aside>

## Keep the machinery small

The keeping part is mostly deletion. Every dependency is a small promise that
someone else will still care. Every clever abstraction is a future afternoon
spent re-learning my own cleverness. So the build systems I actually live with
tend to fit on an index card:

```bash
# the whole "platform," honestly
alias serve='python3 -m http.server 8000'
alias ship='npm run build && rsync -av dist/ server:~/site/'
git config --global alias.st 'status --short'
git config --global alias.lg 'log --oneline -12 --graph --decorate'
```

Nothing in that list is impressive. Everything in it still works. That is not
an accident. It is the design criterion. A tool you keep is a tool you can
repair at 1 a.m. with a clear head and no documentation archaeology.

## Maintenance is the feature

Shipping is a moment; keeping is a practice. The portfolio you are reading did
not need a rewrite so much as it needed someone to finally use the boring
parts well: Markdown files with honest frontmatter, fonts served from the same
origin, a build that produces plain HTML a decade from now without anyone's
permission.

So build the small thing. Finish it on a weeknight. Let it be a little rough,
keep it a little boring, and when it still works next year, let that be the
review that counts.
