#!/usr/bin/env node
/**
 * Guard against publishing the same shoot twice.
 *
 *   node scripts/check-selection-collisions.mjs                  audit everything
 *   node scripts/check-selection-collisions.mjs "1121 Swamp Rd" Furlong
 *   node scripts/check-selection-collisions.mjs --site 2891501
 *
 * WHY THIS EXISTS. Writing a selection file for a property that already had
 * one silently overwrites the old one, and the old one may be better: hand
 * written intro, a curated image list, a second shoot. Two were clobbered
 * that way before this script existed, and both had to be recovered from git.
 *
 * Only about a sixth of the selections carry source.siteId, because most of
 * them predate the HDPhotoHub pipeline. So siteId alone CANNOT be the check.
 * The address comparison below is what actually catches collisions, and it
 * has one sharp edge worth stating plainly:
 *
 *   Existing selections store a full address ("1121 Swamp Rd, Furlong, PA").
 *   HDPhotoHub stores street and city separately ("1121 Swamp Rd" / "Furlong").
 *   Normalise only the street and you get "1121swamp", which is shorter than
 *   the stored key and never equals it. A containment test fixes that, but a
 *   naive one is worse than nothing: the empty string is contained in every
 *   string, so a selection with no address matches all 148 files.
 *
 * Hence: normalise both sides to street+city, and refuse to compare keys
 * shorter than MIN_KEY. Both rules earned their place.
 */
import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const SEL_DIR = "project-selections";
const MIN_KEY = 8;

const STREET_WORDS =
  /\b(st|street|rd|road|dr|drive|ln|lane|ave|avenue|ct|court|cir|circle|way|pl|place|blvd|ter|terrace|pike|hwy|township|twp|pa|nj|usa)\b/g;

export function normalise(...parts) {
  return parts
    .filter(Boolean)
    .join(" ")
    .normalize("NFKD")
    .toLowerCase()
    .replace(STREET_WORDS, " ")
    .replace(/[^a-z0-9]+/g, "");
}

function loadSelections() {
  const out = [];
  for (const file of readdirSync(SEL_DIR)) {
    if (!file.endsWith(".json")) continue;
    let data;
    try {
      data = JSON.parse(readFileSync(join(SEL_DIR, file), "utf8"));
    } catch {
      continue; // videos.json and friends are not selections
    }
    if (!data || typeof data !== "object" || !data.slug) continue;
    out.push({
      file,
      slug: data.slug,
      siteId: data.source?.siteId ?? null,
      // Commercial selections carry no address by design, so fall back to the
      // title. That is weaker, which is why a title-only match is reported as
      // "check" rather than "collision".
      key: normalise(data.address) || normalise(data.title, data.locality),
      fromAddress: Boolean(data.address),
    });
  }
  return out;
}

/** Everything already published that could be the same shoot. */
export function findCollisions(selections, { address, city, siteId } = {}) {
  const hits = [];
  if (siteId != null) {
    for (const s of selections) {
      if (s.siteId != null && String(s.siteId) === String(siteId)) {
        hits.push({ ...s, why: "same source siteId", confidence: "collision" });
      }
    }
  }
  const key = normalise(address, city);
  if (key.length >= MIN_KEY) {
    for (const s of selections) {
      if (s.key.length < MIN_KEY) continue;
      if (hits.some((h) => h.slug === s.slug)) continue;
      if (s.key === key || s.key.includes(key) || key.includes(s.key)) {
        hits.push({
          ...s,
          why: `address matches ${s.file}`,
          confidence: s.fromAddress ? "collision" : "check",
        });
      }
    }
  }
  return hits;
}

const selections = loadSelections();
const args = process.argv.slice(2);

if (args[0] === "--site") {
  const hits = findCollisions(selections, { siteId: args[1] });
  report(hits, `siteId ${args[1]}`);
} else if (args.length) {
  const [address, city] = args;
  const hits = findCollisions(selections, { address, city });
  report(hits, [address, city].filter(Boolean).join(", "));
} else {
  // Audit mode: anything in the set that looks like a duplicate of itself.
  const bySite = new Map();
  const byKey = new Map();
  let problems = 0;
  for (const s of selections) {
    if (s.siteId != null) {
      if (bySite.has(s.siteId)) {
        console.log(`DUPLICATE siteId ${s.siteId}: ${bySite.get(s.siteId)} and ${s.slug}`);
        problems++;
      } else bySite.set(s.siteId, s.slug);
    }
    if (s.key.length >= MIN_KEY) {
      if (byKey.has(s.key)) {
        console.log(`DUPLICATE address: ${byKey.get(s.key)} and ${s.slug}`);
        problems++;
      } else byKey.set(s.key, s.slug);
    }
  }
  console.log(
    problems
      ? `\n${problems} problem(s) in ${selections.length} selections.`
      : `No duplicates. ${selections.length} selections, ${bySite.size} with a siteId.`
  );
  process.exit(problems ? 1 : 0);
}

function report(hits, what) {
  if (!hits.length) {
    console.log(`Clear: nothing already published matches ${what}.`);
    process.exit(0);
  }
  console.log(`Possible collision for ${what}:`);
  for (const h of hits) console.log(`  [${h.confidence}] ${h.file} - ${h.why}`);
  console.log("\nRead the existing file before writing. Do not overwrite it blind.");
  process.exit(1);
}
