#!/usr/bin/env node
// Upload a folder of site assets (not project galleries) to the B2 assets
// bucket, under a prefix that getAssetUrl can address.
//
//   node scripts/upload-site-assets.mjs <localDir> <remotePrefix>
//   node scripts/upload-site-assets.mjs sticky-scroll/web home/build-sequence
//
// Credentials come from ~/.om-media/b2.key and never from the repo, the same
// as sync-project-media.mjs: two lines, key id then application key. The key
// is scoped to om-media-site-assets, which is the bucket NEXT_PUBLIC_ASSET_URL
// points at, so site assets and project galleries share one key.
//
// Existing keys are overwritten: B2 keeps versions, so a re-run is safe and
// the newest upload is what the CDN serves.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { createHash } from "node:crypto";

const [localDir, remotePrefix] = process.argv.slice(2);
if (!localDir || !remotePrefix) {
  console.error("usage: node scripts/upload-site-assets.mjs <localDir> <remotePrefix>");
  process.exit(1);
}

let KEY_ID, KEY;
try {
  [KEY_ID, KEY] = readFileSync(join(homedir(), ".om-media", "b2.key"), "utf8").trim().split(/\r?\n/);
} catch {
  console.error("Could not read ~/.om-media/b2.key (key id on line one, application key on line two).");
  process.exit(1);
}

const TYPES = { webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg",
  png: "image/png", mp4: "video/mp4", webm: "video/webm", svg: "image/svg+xml" };

async function authorise() {
  const res = await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
    headers: { Authorization: `Basic ${Buffer.from(`${KEY_ID}:${KEY}`).toString("base64")}` },
  });
  if (!res.ok) throw new Error(`B2 auth failed: HTTP ${res.status} — check ~/.om-media/b2.key`);
  const body = await res.json();
  const bucketId = body.apiInfo?.storageApi?.bucketId ?? body.allowed?.bucketId;
  if (!bucketId) throw new Error("B2 key is not scoped to a single bucket.");
  return { token: body.authorizationToken, apiUrl: body.apiInfo?.storageApi?.apiUrl ?? body.apiUrl, bucketId };
}

async function uploadUrl(auth) {
  const res = await fetch(`${auth.apiUrl}/b2api/v3/b2_get_upload_url`, {
    method: "POST",
    headers: { Authorization: auth.token, "Content-Type": "application/json" },
    body: JSON.stringify({ bucketId: auth.bucketId }),
  });
  if (!res.ok) throw new Error(`b2_get_upload_url: HTTP ${res.status}`);
  return res.json();
}

const auth = await authorise();
console.log(`B2 authorised (bucket ${auth.bucketId}).\n`);

const files = readdirSync(localDir).filter((f) => !f.startsWith(".") && statSync(join(localDir, f)).isFile()).sort();
let ok = 0, failed = 0;

for (const name of files) {
  const body = readFileSync(join(localDir, name));
  const key = `${remotePrefix.replace(/\/$/, "")}/${name}`;
  const ext = name.split(".").pop().toLowerCase();
  let attempt = 0;
  for (;;) {
    attempt += 1;
    const slot = await uploadUrl(auth); // a fresh slot per attempt: B2 invalidates it on failure
    const res = await fetch(slot.uploadUrl, {
      method: "POST",
      headers: {
        Authorization: slot.authorizationToken,
        "X-Bz-File-Name": encodeURIComponent(key),
        "Content-Type": TYPES[ext] ?? "application/octet-stream",
        "Content-Length": String(body.length),
        "X-Bz-Content-Sha1": createHash("sha1").update(body).digest("hex"),
        "Cache-Control": "public, max-age=31536000, immutable",
      },
      body,
    });
    if (res.ok) {
      console.log(`  ${key}  (${Math.round(body.length / 1024)} KB)`);
      ok += 1;
      break;
    }
    // 503 "no tomes available" and 429 are transient and routine on B2.
    if ((res.status === 503 || res.status === 429) && attempt < 4) {
      await new Promise((r) => setTimeout(r, 400 * attempt));
      continue;
    }
    console.log(`  ${key} FAILED — HTTP ${res.status} ${(await res.text()).slice(0, 120)}`);
    failed += 1;
    break;
  }
}
console.log(`\nuploaded ${ok}${failed ? `, ${failed} failed` : ""}.`);
