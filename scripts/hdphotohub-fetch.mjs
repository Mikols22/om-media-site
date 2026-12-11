#!/usr/bin/env node
// Fetch one HDPhotoHub site and build a contact sheet to choose images from.
//
//   node scripts/hdphotohub-fetch.mjs "2710 River"
//   node scripts/hdphotohub-fetch.mjs --site 3091107
//
// Writes to .hdphotohub/ (gitignored): the raw site JSON, numbered thumbnails,
// and contact-sheet.html to open in a browser. Choosing which photos belong on
// the website is Oscar's call, so this stops at showing them.

import { readFileSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const API = "https://api.hd.pics";
const TOKEN_PATH = join(homedir(), ".om-media", "hdphotohub.token");
const OUT = join(process.cwd(), ".hdphotohub");
const THUMB_TARGET = 500; // wide enough to judge a shot, small enough to load 100 at once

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

// Smallest rendition at or above the target, else the largest available.
function pickRendition(images, target) {
  const sorted = [...(images ?? [])].filter((i) => i.width).sort((a, b) => a.width - b.width);
  if (!sorted.length) return null;
  return sorted.find((i) => i.width >= target) ?? sorted[sorted.length - 1];
}

function shootDate(site) {
  const raw = Array.isArray(site.shoot) ? site.shoot.filter(Boolean)[0] : site.shoot;
  return raw ? String(raw).slice(0, 10) : null;
}

async function main() {
  const args = process.argv.slice(2);
  const siteFlag = args.indexOf("--site");
  const jwt = await authenticate();

  let siteId;
  if (siteFlag !== -1) {
    siteId = Number(args[siteFlag + 1]);
  } else {
    const query = args.join(" ").trim();
    if (!query) {
      console.error('Give an address to search for, e.g. "2710 River"');
      process.exit(1);
    }
    const found = await call(`/sites/search?search=${encodeURIComponent(query)}&quantity=25&expand=mediacount`, jwt);
    const hits = found.data ?? [];
    if (!hits.length) {
      console.log(`Nothing matched "${query}".`);
      return;
    }
    if (hits.length > 1) {
      console.log(`${hits.length} matches for "${query}" — re-run with --site <id>:\n`);
      for (const hit of hits) {
        const where = [hit.location?.address, hit.location?.city].filter(Boolean).join(", ");
        console.log(`  --site ${hit.siteId}   ${where}  (${hit.mediaCount ?? "?"} media, ${hit.clientName ?? "no client"})`);
      }
      return;
    }
    siteId = hits[0].siteId;
  }

  const detail = await call(`/sites/${siteId}?expand=media,client`, jwt);
  const site = detail.data ?? {};
  const photos = (site.media ?? [])
    .filter((m) => m.type === "photo" && m.status === "visible" && m.use === "sitemedia")
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, `site-${siteId}.json`), JSON.stringify(detail, null, 2));

  const thumbDir = join(OUT, `thumbs-${siteId}`);
  rmSync(thumbDir, { recursive: true, force: true });
  mkdirSync(thumbDir, { recursive: true });

  console.log(`\n${site.location?.address ?? "?"}, ${site.location?.city ?? "?"} ${site.location?.region ?? ""}`);
  console.log(`Site #${siteId} · ${site.type} · shoot ${shootDate(site) ?? "(none)"} · client ${site.clientName ?? "?"}`);
  console.log(`${photos.length} photos. Downloading thumbnails...`);

  const tiles = [];
  for (const [index, photo] of photos.entries()) {
    const n = index + 1;
    const thumb = pickRendition(photo.images, THUMB_TARGET);
    const full = pickRendition(photo.images, 2000);
    if (!thumb?.url) continue;
    const res = await fetch(thumb.url);
    if (!res.ok) {
      console.log(`  #${n} failed (HTTP ${res.status})`);
      continue;
    }
    const file = `${String(n).padStart(3, "0")}.jpg`;
    writeFileSync(join(thumbDir, file), Buffer.from(await res.arrayBuffer()));
    tiles.push({ n, file, mediaId: photo.mediaId, name: photo.name, full: full?.width, fullUrl: full?.url });
  }

  const html = `<!DOCTYPE html>
<html lang="en"><meta charset="utf-8"><title>${site.location?.address ?? siteId} — pick images</title>
<style>
 body{background:#111;color:#eee;font:15px/1.5 -apple-system,sans-serif;margin:0;padding:24px}
 h1{font-size:20px;margin:0 0 4px} p{color:#999;margin:0 0 24px}
 .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
 figure{margin:0} img{width:100%;display:block;border-radius:4px}
 figcaption{padding-top:6px;font-size:13px;color:#aaa}
 b{color:#fff;font-size:15px}
</style>
<h1>${site.location?.address ?? ""}, ${site.location?.city ?? ""}</h1>
<p>${photos.length} photos · shoot ${shootDate(site) ?? "unknown"} · tell Claude the numbers you want (5–10 is the target)</p>
<div class="grid">
${tiles.map((t) => `  <figure><img src="thumbs-${siteId}/${t.file}" alt=""><figcaption><b>${t.n}</b> · ${t.full ?? "?"}px wide</figcaption></figure>`).join("\n")}
</div>
</html>`;
  writeFileSync(join(OUT, `contact-sheet-${siteId}.html`), html);

  console.log(`\n${tiles.length} thumbnails saved.`);
  console.log(`\nOpen the contact sheet:\n  open .hdphotohub/contact-sheet-${siteId}.html\n`);
}

main().catch((e) => { console.error(`\n${e.message}\n`); process.exit(1); });
