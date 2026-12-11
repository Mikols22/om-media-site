# Real estate back-catalogue build — notes for Oscar

Built unattended on 2026-12-11. Nothing here is pushed; nothing is uploaded to
B2 yet. Run the sync (one command, at the bottom) when you're happy.

## The reading I took

"Everyone on the CRM" came to 1,267 Real Estate records, 151 with images. That
set is not publishable as-is, so I filtered and judged rather than grinding
through it literally. Every exclusion is listed below so you can overrule me.

## Excluded — not a property at all

| Images | Record | Client |
|---|---|---|
| 1 | TEST — License Acceptance QA fixture project | TEST fixture |
| 4 | 34 Webster Ave, Strathmere — Licensing | Susan Asher |
| 3 + 8 | Parking lot, 2100 Hamilton St — Licensing (x2) | Alon Seltzer |
| 39 | Parking lot, 2100 Hamilton St | Alon Seltzer |
| 388 | Wedding — The Stockton Inn | Toni Handler |
| 152 | 60th Anniversary Picnic, Glen Gardner | Melissa Nascimento |

The wedding and the picnic are real work, but they are not real estate and
would misrepresent the page they landed on.

## Excluded — too few images

32 projects with fewer than 25 images. A ten-photo selection out of nine frames
isn't a selection. Worth revisiting individually if any are jobs you care about.

## Flagged — NOT a listing shoot, despite projectType "Real Estate"

**611 E Gravers Ln, Wyndmoor PA — Rolf Schroeder GC — 30 images.**
Every frame is bathroom detail: vanities, shower fittings, tile, hardware
macros. This is a renovation portfolio shoot for a contractor, not a property
listing. Left out of the real-estate batch because the address rule would
publish a private homeowner's street address over interiors of their bathroom,
for a shoot they were not the client of.

It would make a good Interior Design / renovation project page with locality
only ("Wyndmoor, PA") and Rolf Schroeder credited as the contractor — but
publishing a home address is your call, not mine.

**This is the general problem:** the CRM's `projectType` does not tell you
whether a shoot is a listing or trade work at a private home. Both are filed
as Real Estate. Anything built from this data in bulk has to be looked at.

## Flagged — same address, two agents, same day

| Address | Date | Agents |
|---|---|---|
| 6230 Saw Mill Rd, New Hope | 2026-06-02 | Carl Gambino / Lavinia Smerconish |
| 845 Spring Hill Rd, Riegelsville | 2026-05-26 | Lavinia Smerconish / Carl Gambino |

Same property, same day, two CRM records, near-identical image counts. That is
one shoot billed to a co-listing pair, not a re-shoot — so it should be one
page. Which agent to credit (or both) is yours to decide; I have not built
either.

## Video

53 of the shortlisted projects have video in the CRM, but those are delivery
masters (300MB-1GB). They cannot go on a web page. The Cloudflare Stream
copies that make 2710 River Rd work exist only for HDPhotoHub-era jobs.

So for CRM-era projects there is no web-playable video unless they are on
YouTube or re-encoded. I have not embedded any.

## Held — cancelled project

**1830 Rittenhouse Square, Philadelphia — Alon Seltzer (Compass) — 118 images.**
CRM status is **Canceled**, with no shoot date and no delivery date. The
images are there and fully edited, and the apartment is the best thing I saw
all morning — ornate plasterwork, parquet, a cobalt-and-brass range, arched
windows onto the square.

I have not built it. "Cancelled" can mean an unpaid invoice, a withdrawn
listing or a dispute, and none of those are things to publish past. If it
cancelled for a boring reason, say so and it's twenty minutes of work — the
selection is already made (#114, #116, #95, #115, #2, #94, #118, #111, #109,
#102).

It is the only cancelled project in the shortlist; the other 111 are
Delivered or Completed.

## What's actually built

**123 Court St, Newtown — Kylie Miller — 2026-11-12.**
The George Worstall House, 1774, in Newtown's stone row. Ten photographs:
front elevation, the historic street, the stone archway, dining room, kitchen,
breakfast nook, primary bedroom, the timber pavilion, the walled garden, and
the 1774 plaque. Page renders on localhost; images are broken until the B2
sync runs.

## How this works now

```
project-selections/<slug>.json     the decisions — which photos, what they show
        │  node scripts/generate-project-pages.mjs
        ▼
src/content/projects/<slug>.ts     generated, disposable
.hdphotohub/manifests/<slug>.json  generated, feeds the B2 sync
```

Selections are committed because they are the editorial record. The generated
files are not worth reviewing line by line — the selection file is.

To add a project: write a selection file, run the generator, run the sync.

## To finish — one command

```bash
cd ~/Documents/om-media-site && node scripts/sync-project-media.mjs --all
```

That uploads every manifest's images to B2 at 2048px. Add `--dry-run` first if
you want to see which source file each pick resolves to before anything moves.

## Where I got to, honestly

The contact-sheet script is slow — about two minutes per property, and it is
working through all 151 rather than just my shortlist. In the hour I had it
reached about ten. So this is one project built, two flagged, and the
machinery proven end to end, not the back catalogue done.

The remaining 109 are mechanical now in the sense that the tooling works, but
each still needs a person — or me — to look at the photographs and choose. The
611 E Gravers and 1830 Rittenhouse cases are why: the CRM cannot tell you
which shoots are listings, whose address is safe to publish, or which jobs
ended badly. That judgement is the work.
