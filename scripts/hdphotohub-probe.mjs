#!/usr/bin/env node
// Probe the HDPhotoHub API and report what we actually have to work with.
//
// Runs on Oscar's Mac, not in the sandbox: the API token lives at
// ~/.om-media/hdphotohub.token and only this machine can reach api.hd.pics.
// Full responses go to .hdphotohub/ (gitignored) because they carry client
// names, emails and phone numbers; the console summary deliberately omits
// those so it can be pasted into a chat safely.

import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const API = "https://api.hd.pics";
const TOKEN_PATH = join(homedir(), ".om-media", "hdphotohub.token");
const OUT_DIR = join(process.cwd(), ".hdphotohub");

function readToken() {
  try {
    const token = readFileSync(TOKEN_PATH, "utf8").trim();
    if (!token) throw new Error("file is empty");
    return token;
  } catch (error) {
    console.error(`\nCouldn't read your API token from ${TOKEN_PATH}`);
    console.error(`(${error.message})\n`);
    console.error("Re-run the Terminal command that saves it, then try again.");
    process.exit(1);
  }
}

async function call(path, jwt) {
  const res = await fetch(`${API}${path}`, {
    headers: { Authorization: `Bearer ${jwt}`, Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`GET ${path} -> HTTP ${res.status} ${res.statusText}`);
  }
  return res.json();
}

// Exchange the long-lived token for a short-lived JWT, so the token itself
// travels once rather than on every request.
async function authenticate(token) {
  const res = await fetch(`${API}/auth/authtoken`, {
    method: "POST",
    headers: { "hd-token": token, Accept: "application/json" },
  });
  if (res.status === 401) {
    throw new Error(
      "The API rejected the token (401). Check it was pasted whole, and that it's still Active in HDPhotoHub.",
    );
  }
  if (!res.ok) throw new Error(`Auth failed: HTTP ${res.status} ${res.statusText}`);
  const body = await res.json();
  if (!body.accessToken) throw new Error("Auth succeeded but returned no accessToken.");
  return body;
}

function describeRenditions(media) {
  const images = Array.isArray(media.images) ? media.images : [];
  return images
    .map((image) => {
      const mb = image.fileSize ? (image.fileSize / 1024 / 1024).toFixed(2) : "?";
      return `${image.width}x${image.height} (${mb} MB)`;
    })
    .join(", ");
}

async function main() {
  const auth = await authenticate(readToken());
  console.log(`\nAuthenticated as ${auth.brand ?? "your brand"}.`);
  console.log(`Roles on this token: ${(auth.roles ?? []).join(", ") || "(none listed)"}`);

  // Newest shoots first — the most recent work is the most likely to be worth publishing.
  const search = await call("/sites/search?quantity=25&sort=bought%20desc&expand=mediacount", auth.accessToken);
  const sites = search.data ?? [];
  console.log(`\nFound ${sites.length} sites on the first page (more pages: ${search.nextPage != null ? "yes" : "no"}).\n`);

  for (const site of sites.slice(0, 10)) {
    const where = [site.location?.address, site.location?.city, site.location?.region]
      .filter(Boolean)
      .join(", ");
    console.log(
      `  #${site.siteId}  ${where || "(no address)"} — ${site.mediaCount ?? "?"} media, status ${site.status}`,
    );
  }

  if (!sites.length) {
    console.log("No sites returned, so there's nothing to sample. Stopping here.");
    return;
  }

  // Take the newest site with media and look at what sizes are actually stored.
  const sample = sites.find((s) => (s.mediaCount ?? 0) > 0) ?? sites[0];
  const detail = await call(`/sites/${sample.siteId}?expand=media`, auth.accessToken);
  const data = detail.data ?? {};
  const media = Array.isArray(data.media) ? data.media : [];

  console.log(`\n--- Sample site #${sample.siteId} ---`);
  console.log(`Address:    ${data.location?.address ?? "?"}, ${data.location?.city ?? "?"}`);
  console.log(`Shoot date: ${data.shoot ?? "(none recorded)"}`);
  console.log(`Type:       ${data.type ?? "?"}      Status: ${data.status ?? "?"}`);
  console.log(`Media:      ${media.length} items`);

  const photos = media.filter((m) => m.type === "photo");
  console.log(`            ${photos.length} photos, ${media.length - photos.length} other (video, floorplan, etc.)`);

  console.log(`\nRendition sizes stored per photo (first 3):`);
  for (const photo of photos.slice(0, 3)) {
    console.log(`\n  "${photo.name ?? "(unnamed)"}"`);
    console.log(`    description: ${photo.description ?? "(none)"}`);
    console.log(`    status: ${photo.status}, use: ${photo.use}, order: ${photo.order}`);
    console.log(`    original:   ${photo.original?.width}x${photo.original?.height}`);
    console.log(`    renditions: ${describeRenditions(photo) || "(none listed)"}`);
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(join(OUT_DIR, "search.json"), JSON.stringify(search, null, 2));
  writeFileSync(join(OUT_DIR, "sample-site.json"), JSON.stringify(detail, null, 2));
  console.log(`\nFull responses written to .hdphotohub/ (gitignored).`);
  console.log(`Nothing above includes client contact details; the files do.\n`);
}

main().catch((error) => {
  console.error(`\n${error.message}\n`);
  process.exit(1);
});
