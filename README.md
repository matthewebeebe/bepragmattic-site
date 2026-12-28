# bepragmattic.com

The Pragmattic Design site, built with [Astro](https://astro.build).

## Where things live

| What | Where |
|---|---|
| Case studies (the words, images, demos) | `src/content/case-studies/*.mdx` — one file each |
| The case-study template (hero, info line, previous/next) | `src/layouts/CaseStudy.astro` |
| Header, footer, fonts | `src/layouts/Base.astro` |
| Colours, type, spacing | `src/styles/global.css` (top of the file) |
| The block kit | `src/components/blocks/` |
| Homepage | `src/pages/index.astro` |

## Add a case study

1. Copy an existing file in `src/content/case-studies/` and rename it. The file name becomes the URL (`cohart.mdx` → `/cohart/`).
2. Change the fields at the top (title, tagline, year, role, engagement, hero demo…). `order` sets its place on the homepage and in next/previous links.
3. Write the story underneath using the blocks below.
4. Set `draft: true` to keep it off the live site while you work on it.

## The block kit

No imports needed — use these by name in any case study.

```mdx
<Lede demo="…optional demo link…">Big opening paragraph on a dark band.</Lede>

<Section tone="light | dark | charcoal" width="narrow | wide">
  ## Any heading
  Any paragraphs…
</Section>

<Columns count={2 or 3}>
  <Col>…</Col>
  <Col>…</Col>
</Columns>

<Gallery cols={1–3} stagger images={[{ src: "…", caption: "…" }]} />
<Walkthrough title="…" steps={[{ text: "…", src: "…", box: [left, top, right, bottom] }]} />
<Demo src="…" ratio="16 / 10" maxWidth="830px" />
<DemoButton href="…" label="Open the demo" />
<Decision title="…">Problem, then **what you did**.</Decision>
<Quote by="Name · Title, Company">“…”</Quote>
```

Leave a blank line after an opening tag and before a closing tag when there’s Markdown inside.

## Analytics

Vercel Web Analytics counts visits and page views. Click events are defined in `src/components/TrackEvents.astro`.
To see whether a link you sent was used, add `?ref=name` to it: `https://www.bepragmattic.com/compa/?ref=joby` logs a “Shared link” event for `joby`.

To leave your own visits out, open the site once with `?track=off` in each browser you use (`?track=on` undoes it).

## Run it

```
npm install
npm run dev      # live preview at http://localhost:4321
npm run build    # the real site, in dist/
npm run preview  # flat offline copy (images and demos shown as stand-ins), in preview-dist/
```
