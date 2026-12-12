#!/usr/bin/env node
// Page the whole HDPhotoHub archive into one local index.
//
//   node scripts/hdphotohub-index.mjs
//
// Runs on Oscar's Mac, not in the sandbox: the token lives at
// ~/.om-media/hdphotohub.token and only this machine can reach api.hd.pics.
//
// Writes .hdphotohub/index.json (gitignored — it carries client names). The
// console summary deliberately omits names so it can be pasted into a chat,
// matching hdphotohub-probe.mjs.
//
// This is the pre-CRM back catalogue: everything shot before the CRM existed,
// which is where Doylestown Country Club and the other club work should be.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const API = "https://api.hd.pics";
const TOKEN_PATH = join(homedir(), ".om-media", "hdphotohub.token");
const OUT = join(process.cwd(), ".hdphotohub");
const PER_PAGE = 100;

async function authenticate() {
  let token;
  try {
    token = readFileSync(TOKEN_PATH, "utf8").trim();
  } catch {
    console.error(`No API token at ${TOKEN_PATH}. Save it first.`);
    process.exit(1);
  }
  const res = await fetch(`${API}/auth/authtoken`, {
    method: "POST",
    headers: { "hd-token": token, Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`Auth failed: HTTP ${res.status}`);
  return (await res.json()).accessToken;
}

async function call(path, jwt) {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${jwt}`, Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`GET ${path} -> HTTP ${res.status}`);
  return res.json();
}

const jwt = await authenticate();
mkdirSync(OUT, { recursive: true });

const sites = [];
const seen = new Set();
let page = 0;

for (;;) {
  // The offset parameter is `offset` — established with
  // hdphotohub-probe-paging.mjs, which found that start, page, from, skip,
  // startIndex and nextPage are all silently ignored and return page one.
  // Guessing it cost a run, so it is written down here.
  const path = `/sites/search?search=&quantity=${PER_PAGE}&offset=${page}&expand=mediacount`;
  let body;
  try {
    body = await call(path, jwt);
  } catch (error) {
    console.error(`\nStopped at offset ${page}: ${error.message}`);
    break;
  }
  const batch = body.data ?? [];
  let added = 0;
  for (const site of batch) {
    if (seen.has(site.siteId)) continue;
    seen.add(site.siteId);
    sites.push(site);
    added += 1;
  }
  process.stdout.write(`\r  fetched ${sites.length} sites…`);
  // Stop when a page returns nothing new: a server that ignores the offset
  // would otherwise hand back page one for ever. This is what caught the
  // wrong parameter name on the first run rather than looping.
  if (!batch.length || added === 0) break;
  if (typeof body.nextPage === "number" && body.nextPage > page) page = body.nextPage;
  else page += PER_PAGE;
  if (page > 20000) break; // hard stop, in case nextPage misbehaves
}

writeFileSync(join(OUT, "index.json"), JSON.stringify(sites, null, 1));
console.log(`\n\n  ${sites.length} sites written to .hdphotohub/index.json\n`);

// Summary only — no client names, so this can be pasted into a chat.
const withMedia = sites.filter((s) => (s.mediaCount ?? 0) > 0);
const years = {};
const brokerages = {};
for (const s of withMedia) {
  const year = String(s.shoot?.[0] ?? s.created ?? "").slice(0, 4) || "unknown";
  years[year] = (years[year] ?? 0) + 1;
  const g = s.groupName || "(none)";
  brokerages[g] = (brokerages[g] ?? 0) + 1;
}
console.log(`  with media: ${withMedia.length}   images in total: ${withMedia.reduce((t, s) => t + (s.mediaCount ?? 0), 0).toLocaleString()}\n`);
console.log("  by year:");
for (const [y, n] of Object.entries(years).sort()) console.log(`    ${y}  ${n}`);
console.log("\n  by group:");
for (const [g, n] of Object.entries(brokerages).sort((a, b) => b[1] - a[1]).slice(0, 15)) {
  console.log(`    ${String(n).padStart(4)}  ${g}`);
}
