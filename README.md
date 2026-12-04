# tom

Personal site — [tomobrien.vercel.app](https://tomobrien.vercel.app). Built with [Astro](https://astro.build); ships static HTML with almost no JavaScript.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # outputs to dist/
```

## Adding a project

Create `src/content/projects/<slug>.mdx`:

```yaml
---
title: My project
description: One-line summary shown on cards.
date: "2026-01-01"
media: /media/my-project.mp4   # or .webp / .png
repository: Tom0Brien/repo     # optional
paper: /papers/my-paper.pdf    # optional
url: https://example.com       # optional
featured: 4                    # optional; featured projects are shown first, in this order
---
```

Math (`$$ … $$`) and fenced code blocks work out of the box. Papers on the home page live in `src/data/papers.ts`.

## Media

Videos are kept small so pages load fast. To add one, run from the repo root:

```sh
scripts/media.sh path/to/folder-with-originals public/media
```

This writes, for each video: a compressed `name.mp4` (≤1280px, no audio), a short `name-preview.mp4` played on card hover, a `name.webp` poster, and you then make a card thumbnail with:

```sh
ffmpeg -i public/media/name.webp -vf scale=800:-2 -c:v libwebp -quality 75 public/media/name-card.webp
```

Then add the new file's size to `src/data/media-sizes.json` (`[width, height]`) so the page doesn't jump while it loads.

Old Obsidian notes are kept (unpublished) in `drafts/`.
