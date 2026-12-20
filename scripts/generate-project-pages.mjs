#!/usr/bin/env node
/**
 * Turn selection files into project pages and B2 sync manifests.
 *
 *   node scripts/generate-project-pages.mjs
 *
 * Reads project-selections/<slug>.json — the human decisions: which
 * photographs, what to call them, what they show — and writes the mechanical
 * parts: src/content/projects/<slug>.ts, the manifest the B2 sync reads, and
 * the index that registers every project.
 *
 * Selections are kept separate from generated files, and committed, because
 * they are the editorial record: which photographs were chosen and what they
 * show. The .ts files under src/content/projects are derived and disposable;
 * these are not.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const SEL_DIR = "project-selections";
const MAN_DIR = ".hdphotohub/manifests";
const OUT_DIR = "src/content/projects";

const esc = (s) => String(s).replace(/\\/g, "\\\\").replace(/"/g, '\\"');
const camel = (slug) => slug.replace(/[^a-z0-9]+(.)/gi, (_, c) => c.toUpperCase()).replace(/^[0-9]+/, (n) => `p${n}`);

/** A selection carries either one shoot inline, or several under `shoots`.
 *  Normalising here keeps every downstream path identical. */
// A shoot comes from the CRM or, for the pre-CRM back catalogue, from
// HDPhotoHub. Before this existed the generator assumed the CRM and wrote
// projectId: "null" for anything else, which produced a page that looked
// right and a manifest the sync could never resolve.
function sourceOf(sh) {
  if (sh.source?.system === "hdphotohub") {
    return { system: "hdphotohub", siteId: sh.source.siteId };
  }
  // Delivered files that never went through HDPhotoHub or the CRM (e.g. a
  // hotel contract Oscar sends over directly). `dir` is a local folder of the
  // finished JPEGs; the sync reads them from disk in filename order.
  if (sh.source?.system === "manual") {
    return { system: "manual", dir: sh.source.dir };
  }
  return { system: "crm", projectId: sh.crmProjectId };
}

// Written in the file's own style rather than via JSON.stringify, so adding
// HDPhotoHub support does not reformat the source line of all 127 CRM pages
// and bury the real change in a 128-file diff.
function sourceLiteral(sh) {
  const source = sourceOf(sh);
  if (source.system === "manual") return `{ system: "manual" }`;
  return source.system === "hdphotohub"
    ? `{ system: "hdphotohub", siteId: ${source.siteId} }`
    : `{ system: "crm", projectId: "${esc(source.projectId)}" }`;
}

// The manifest additionally tells the sync where to read the originals from.
// A CRM shoot has an export on disk; an HDPhotoHub shoot is fetched from the
// API by site id, so an exportPath there would be a path to nothing.
function manifestSourceOf(sh) {
  const source = sourceOf(sh);
  if (source.system === "hdphotohub" || source.system === "manual") return source;
  return {
    ...source,
    exportPath: `~/Developer/OM Media CRM Build/om-media-crm/.website-export/project-${sh.crmProjectId}.json`,
  };
}

function shootsOf(sel) {
  if (sel.shoots?.length) {
    return sel.shoots.map((sh, i) => ({
      id: sh.id ?? (i === 0 ? "main" : `shoot-${i + 1}`),
      label: sh.label ?? "Shoot",
      date: sh.date ?? null,
      crmProjectId: sh.crmProjectId ?? sel.crmProjectId,
      source: sh.source ?? sel.source ?? null,
      images: sh.images ?? [],
      floorPlans: sh.floorPlans ?? [],
    }));
  }
  return [{
    id: sel.shootId ?? "main",
    label: sel.shootLabel ?? "Shoot",
    date: sel.date ?? null,
    crmProjectId: sel.crmProjectId,
    source: sel.source ?? null,
    images: sel.images ?? [],
    floorPlans: sel.floorPlans ?? [],
  }];
}

/** Floor plans are picked like any other photograph but render on their own,
 *  so they keep numbering on from the images and sit in a separate field. */
function floorPlans(sel) {
  const shoots = shootsOf(sel);
  const lines = shoots.flatMap((sh) =>
    sh.floorPlans.map((im, i) => `    image("${sh.id}", "${String(sh.images.length + i + 1).padStart(2, "0")}-${im.name}.jpg", "${esc(im.alt)}"),`),
  );
  if (!lines.length) return "";
  return `
  floorPlans: [
${lines.join("\n")}
  ],
`;
}

function projectFile(sel) {
  const shoots = shootsOf(sel);
  // A co-listed property has two agents. Both get credited on one page
  // rather than the shoot being split across two half-pages.
  const people = Array.isArray(sel.client) ? sel.client : sel.client?.name ? [sel.client] : [];
  const credits = people.length
    ? `\n  credits: [\n${people.map((c) => `    {\n      name: "${esc(c.name)}",\n      role: "${esc(c.role ?? "Listing Agent")}",${c.company ? `\n      company: "${esc(c.company)}",` : ""}\n    },`).join("\n")}\n  ],\n`
    : "\n";
  const sourced = sel.videos ?? videoMap[sel.crmProjectId] ?? [];
  const videos = sourced.length
    ? `\n  videos: [\n${sourced
        .map(
          (v) =>
            `    {\n      title: "${esc(v.title)}",\n${
              v.streamUid ? `      streamUid: "${esc(v.streamUid)}",\n` : ""
            }${v.youTubeId ? `      youTubeId: "${esc(v.youTubeId)}",\n` : ""}      orientation: "${v.orientation ?? "landscape"}",\n    },`,
        )
        .join("\n")}\n  ],\n`
    : "";

  return `import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/${sel.slug}";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(\`\${PREFIX}/\${shoot}/\${file}\`, \`/images/projects/${sel.slug}/\${shoot}/\${file}\`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/${sel.slug}.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project ${sel.crmProjectId}. */
export const project: Project = {
  slug: "${sel.slug}",
  title: "${esc(sel.title)}",
  description:
    "${esc(sel.description)}",
  type: "${sel.type ?? "Real Estate"}",

  shoots: [
${shoots.map((sh) => `    {\n      id: "${sh.id}",${sh.label && sh.label !== "Shoot" ? `\n      label: "${esc(sh.label)}",` : ""}${sh.date ? `\n      date: "${sh.date}",` : ""}\n      source: ${sourceLiteral(sh)},\n    },`).join("\n")}
  ],
${(sel.type ?? "Real Estate") === "Real Estate" && sel.address ? `\n  address: "${esc(sel.address)}",` : ""}
  locality: "${esc(sel.locality)}",

  industries: [${sel.industries.map((i) => `"${i}"`).join(", ")}],
  services: [${sel.services.map((s) => `"${esc(s)}"`).join(", ")}],
${credits}${videos}
  intro: [
${sel.intro.map((p) => `    "${esc(p)}",`).join("\n")}
  ],

  images: [
${shoots.flatMap((sh) => sh.images.map((im, i) => `    image("${sh.id}", "${String(i + 1).padStart(2, "0")}-${im.name}.jpg", "${esc(im.alt)}"),`)).join("\n")}
  ],
${floorPlans(sel)}};
`;
}

function manifest(sel) {
  return {
    slug: sel.slug,
    b2Prefix: `Galleries/projects/${sel.slug}`,
    shoots: shootsOf(sel).map((sh) => ({
      id: sh.id,
      label: sh.label,
      date: sh.date,
      source: manifestSourceOf(sh),
      select: [...sh.images, ...sh.floorPlans].map((im) => ({ n: im.n, name: im.name })),
    })),
  };
}

// Films found on YouTube, keyed by CRM project id. Recorded when spotted so
// an id isn't lost between finding it and building that project's gallery.
let videoMap = {};
try {
  videoMap = JSON.parse(readFileSync(join(SEL_DIR, "videos.json"), "utf8"));
} catch {}

const files = readdirSync(SEL_DIR)
  .filter((f) => f.endsWith(".json") && f !== "videos.json")
  .sort();
if (!files.length) { console.log("No selections yet."); process.exit(0); }
mkdirSync(MAN_DIR, { recursive: true });

const slugs = [];
for (const file of files) {
  const sel = JSON.parse(readFileSync(join(SEL_DIR, file), "utf8"));
  writeFileSync(join(OUT_DIR, `${sel.slug}.ts`), projectFile(sel));
  writeFileSync(join(MAN_DIR, `${sel.slug}.json`), JSON.stringify(manifest(sel), null, 2));
  slugs.push(sel.slug);
  const n = shootsOf(sel).reduce((t, sh) => t + sh.images.length + sh.floorPlans.length, 0);
  console.log(`  ${sel.slug}  (${n} images)`);
}

// Rebuild the index. Hand-written projects stay listed explicitly so the
// generator never silently drops one.
const HAND = ["lakeside-lower-level-speakeasy", "2710-river-rd-new-hope"];
const all = [...HAND, ...slugs.filter((s) => !HAND.includes(s))];
writeFileSync(join(OUT_DIR, "index.ts"), `import { projectDate, type Project } from "@/content/projects/types";
${all.map((s) => `import { project as ${camel(s)} } from "@/content/projects/${s}";`).join("\n")}

/**
 * Every project, newest first. Undated projects sort last rather than first —
 * an unknown date should not outrank a known one.
 *
 * Partly generated: scripts/generate-project-pages.mjs rewrites this file from
 * .hdphotohub/selections. Hand-written projects are listed first in that
 * script so regeneration can't drop them.
 */
export const projects: Project[] = [
${all.map((s) => `  ${camel(s)},`).join("\n")}
].sort((a, b) => {
  const dateA = projectDate(a);
  const dateB = projectDate(b);
  if (dateA && dateB) return dateB.localeCompare(dateA);
  if (dateA) return -1;
  if (dateB) return 1;
  return a.title.localeCompare(b.title);
});

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Projects tagged with a portfolio category slug, for that category's page. */
export function projectsInIndustry(slug: string): Project[] {
  return projects.filter((project) => project.industries.includes(slug));
}
`);
console.log(`\n${slugs.length} generated, ${all.length} projects registered.`);
