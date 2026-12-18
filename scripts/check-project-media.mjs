#!/usr/bin/env node
/**
 * Refuse to publish a project whose photographs do not exist yet.
 *
 * WHY THIS EXISTS
 *
 * On 18 Dec 2026 eighteen back-catalogue projects were generated, committed
 * and very nearly pushed to production. Every page was correct TypeScript, the
 * build was green, the typecheck was clean, and all eighteen would have gone
 * live with every single photograph returning 404 — because the pages had been
 * generated from the curation step while `sync-project-media.mjs` had never
 * run, so nothing was ever uploaded to Backblaze. Nothing in the build, the
 * typecheck or the lint says a word about this: a project page is just data,
 * and data that names a file nobody uploaded still compiles.
 *
 * A project's photographs are the entire point of the page. "It builds" is not
 * evidence that it is publishable, so this checks the one thing that matters.
 *
 *   node scripts/check-project-media.mjs              # first image of each
 *   node scripts/check-project-media.mjs --all        # every image (slow)
 *   node scripts/check-project-media.mjs <slug> ...   # just these
 *
 * Exits non-zero if anything is missing, so it can gate a commit or a deploy.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const DIR = "src/content/projects";
const BASE =
  process.env.NEXT_PUBLIC_ASSET_URL ??
  "https://f005.backblazeb2.com/file/om-media-site-assets";

const args = process.argv.slice(2);
const checkAll = args.includes("--all");
const only = args.filter((a) => !a.startsWith("--"));

/**
 * Read the generated project modules as text rather than importing them.
 * Importing means resolving `@/` aliases and TypeScript through a bundler;
 * these files are machine-generated from one template, so the shape is known
 * and a regex is both sufficient and dependency-free.
 */
function projectsOnDisk() {
  return readdirSync(DIR)
    .filter((f) => f.endsWith(".ts") && f !== "index.ts" && f !== "types.ts")
    .map((f) => f.replace(/\.ts$/, ""))
    .filter((slug) => only.length === 0 || only.includes(slug))
    .map((slug) => {
      const src = readFileSync(join(DIR, `${slug}.ts`), "utf8");

      // Two shapes exist. Most projects are generated from a selection and use
      // a PREFIX plus image("<shoot>", "<file>") against the asset host. A few
      // older ones (lakeside-lower-level-speakeasy) point at local files in
      // public/ through their own path constant. Both are legitimate, and a
      // checker that only understood the first would call the second broken.
      const consts = Object.fromEntries(
        [...src.matchAll(/const (\w+) = "([^"]+)"/g)].map(([, k, v]) => [k, v]),
      );

      const images = [];
      const prefix = consts.PREFIX ?? null;
      if (prefix) {
        for (const [, shoot, file] of src.matchAll(/image\("([^"]+)",\s*"([^"]+)"/g)) {
          images.push({ remote: `${BASE}/${prefix}/${shoot}/${file}`, label: `${shoot}/${file}` });
        }
      }
      for (const [, name, file] of src.matchAll(/src: `\$\{(\w+)\}\/([^`]+)`/g)) {
        const base = consts[name];
        if (!base) continue;
        if (base.startsWith("http")) images.push({ remote: `${base}/${file}`, label: file });
        else images.push({ local: `public${base}/${file}`, label: `${base}/${file}` });
      }

      return { slug, images };
    });
}

async function exists(url) {
  // HEAD first; some object stores answer HEAD differently, so a non-200 HEAD
  // is confirmed with a ranged GET before it is called a miss.
  try {
    const head = await fetch(url, { method: "HEAD" });
    if (head.ok) return true;
  } catch {
    /* fall through */
  }
  try {
    const get = await fetch(url, { headers: { Range: "bytes=0-0" } });
    return get.ok;
  } catch {
    return false;
  }
}

const projects = projectsOnDisk();
const missing = [];
let checked = 0;

const queue = [...projects];
async function worker() {
  while (queue.length) {
    const p = queue.shift();
    if (p.images.length === 0) {
      missing.push({ slug: p.slug, file: "(no images found in module)" });
      continue;
    }
    for (const img of checkAll ? p.images : p.images.slice(0, 1)) {
      checked += 1;
      const present = img.local ? existsSync(img.local) : await exists(img.remote);
      if (!present) {
        missing.push({ slug: p.slug, file: img.label });
        if (!checkAll) break;
      }
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));

const broken = [...new Set(missing.map((m) => m.slug))];
console.log(
  `Checked ${checked} file${checked === 1 ? "" : "s"} across ${projects.length} project${
    projects.length === 1 ? "" : "s"
  }.`,
);

if (broken.length === 0) {
  console.log("All project media is present.");
  process.exit(0);
}

console.error(`\n${broken.length} project(s) have media that is not uploaded:\n`);
for (const slug of broken) {
  const files = missing.filter((m) => m.slug === slug);
  console.error(`  ${slug}`);
  for (const f of files.slice(0, 3)) console.error(`      missing: ${f.file}`);
  if (files.length > 3) console.error(`      ...and ${files.length - 3} more`);
}
console.error(
  `\nRun: node scripts/sync-project-media.mjs <slug>   (uploads that project's media)`,
);
console.error("Do not publish these pages until this passes.");
process.exit(1);
