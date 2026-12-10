# Blog image migration — DONE

The 9 posts migrated from oscarmikols.com no longer depend on Squarespace.

## What happened

All 36 images were pulled off Squarespace's CDN while the subscription was
still live, using `scripts/migrate-blog-images.py`, and now live in
`public/images/blog/<post-slug>/`. Every post references a local path.

They were then optimized: 13 screenshot PNGs were converted to progressive
JPEG at quality 82, and two oversized JPEGs were recompressed. One PNG was
left alone because it genuinely uses transparency.

**51 MB → 15 MB**, with no visible quality loss. That matters because a
3.6 MB hero image would have been the largest contentful paint on those
pages, and mobile LCP is this site's weakest Core Web Vitals signal.

The `images.squarespace-cdn.com` and `static1.squarespace.com` entries have
been removed from `remotePatterns` in `next.config.ts`.

## What this means

**Squarespace can now be cancelled without breaking the blog.** Nothing on
om-media.com loads from Squarespace any more.

Before cancelling, still confirm:

- The 301s in `next.config.ts` only take effect once `oscarmikols.com`
  resolves to Vercel. Point the domain before cancelling, not after, or the
  old URLs return nothing and their SEO equity is lost.
- Google Search Console change of address.
- The Google Business Profile website URL.

## If images ever move to B2

They do not need to — 15 MB of blog imagery is fine in the repo, and serving
from `/public` means no B2 dependency for the blog. If it ever becomes
desirable, swap the string paths for
`getAssetUrl("Galleries/blog/<slug>/<file>", "/images/blog/<slug>/<file>")`
and upload the folder, matching how the galleries already work.

## Re-running the script

`scripts/migrate-blog-images.py` is idempotent and safe to re-run, but it
only works while the Squarespace site is live. Once cancelled, it has
nothing to fetch — the local copies are the only copies, so they are now
part of the repo's actual content.
