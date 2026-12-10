# Blog: how it works, and how a post gets written

## Where posts live

Posts are TypeScript content modules, not MDX. The site has no markdown
toolchain and adding one meant new dependencies, so each post is a typed
object validated by `tsc` — a malformed post fails the build instead of
rendering broken.

```
src/content/blog/types.ts      BlogPost + BlogBlock shapes, reading time
src/content/blog/index.ts      imports every post, sorts by date desc
src/content/blog/posts/*.ts    one file per post, named for its slug
src/components/BlogBody.tsx    renders the blocks
src/app/blog/page.tsx          index
src/app/blog/[slug]/page.tsx   post, Article + BreadcrumbList JSON-LD
```

## Adding a post by hand

1. Create `src/content/blog/posts/<slug>.ts` exporting a `BlogPost`.
2. Import it in `src/content/blog/index.ts` and add it to the array.
3. `npm run build`. The sitemap, the index page, related posts, and the
   structured data all pick it up automatically.

Block types available: `p`, `h2`, `h3`, `ul`, `quote`, `image`, `video`
(a YouTube facade that only loads the iframe on click), and `note`.

## The weekly drafting task

A scheduled task drafts one post a week. It is deliberately **a drafting
pipeline, not an auto-publisher** — it writes a draft and stops. Nothing
reaches the site until Oscar reads it and it gets committed.

That constraint is not caution for its own sake. Google's spam policy on
"scaled content abuse" targets content produced primarily to rank rather
than to help a reader, and it does not care whether a human or a model
wrote it. A weekly post generated from nothing but "our industry" has no
original reporting, no first-hand experience, and no photography — which is
the exact profile that gets a site demoted. A demotion would hit the
service pages too, so the downside is far worse than the upside.

What makes OM Media's version safe is that the drafts come from **real
inputs we already own**:

- an episode of The OM hOMe Show (18 in the library, each one a named local
  expert saying something specific on camera)
- a completed shoot, with the photos from it
- a client result worth writing up

Each of those produces a post with original media, first-hand experience,
and a real person in it. That is content Google rewards, and it is the
opposite of scaled content.

## Known gaps

- **Images.** Every migrated post still loads imagery from Squarespace's
  CDN. See `docs/blog-image-migration.md` — this must be resolved before the
  Squarespace subscription is cancelled.
- **`a-speakeasy-downstairs-lakeside-custom-homes-renovation`** had an
  unfinished section on the old site. Under "What the Homeowners Said" were
  three bullets that are interview prompts, not quotes — notes Oscar wrote
  to himself and never filled in. The section was dropped rather than
  published as-is. The homeowner quotes from that shoot would slot straight
  back in.
- **`why-custom-millwork-is-a-top-luxury-home-investment`** references the
  Herb Benjamin episode, but that video is not in `videoLibrary.ts`, so the
  post has no embed. Add the YouTube ID to the library and drop a `video`
  block into the post.
- **Keyword overlap.** `complete-guide-to-real-estate-photography-for-realtors`
  and `why-professional-real-estate-photography-sells-homes-faster-in-bucks-county`
  both target real estate photography in Bucks County and will compete with
  each other in search. Options: merge them into one definitive guide and
  301 the weaker URL, or re-angle the second toward a narrower query it can
  own outright.
- **The 2019 date.** The second of those posts carried a `publishOn` of
  2019-05-28 on Squarespace, which is a leftover template default — the
  business did not exist on the site then and every other post is 2026. Its
  hero image filename is `Screenshot 2026-03-03`, so it is dated
  **2026-03-03** here. Correct it if the real date is known.
