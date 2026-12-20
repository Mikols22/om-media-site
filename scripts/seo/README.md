# Photo-based copy rewrite

Pages generated in bulk carry placeholder alt text ("— photo 3") and templated
descriptions. These two helpers replace them with copy written from the photos.

1. `python3 scripts/seo/rwsheet.py` — prints how many pages still need it.
2. `python3 scripts/seo/rwsheet.py 0 12` — contact sheet of the next 12 (newest
   first) at `/tmp/rw/sheet-0000.jpg`, metadata printed as JSON lines. Always
   start at 0: finished pages drop off the list.
3. Look at the sheet; write one JSON line per page to a file:
   `{"slug","d" (description),"i" (intro sentences),"a" (one alt per photo, in
   numbered order),"t" (optional new title)}`.
4. `python3 scripts/seo/rwapply.py <file>` — applies; reports count mismatches.
5. `node scripts/generate-project-pages.mjs`, `npx tsc --noEmit`, commit.

Rules: positive, design-forward titles; describe only what is visible or known
from the page data; listings keep the address title and credit the agent;
"A Home in <Town>" pages never get a street address.
