#!/usr/bin/env node
/**
 * Pull the chosen images for a project from HDPhotoHub and the CRM, normalise
 * them, and upload to Backblaze B2 — without anything landing in Oscar's
 * folders. Working files go to a temp dir and are removed on exit.
 *
 *   node scripts/sync-project-media.mjs 2710-river-rd-new-hope
 *   node scripts/sync-project-media.mjs 2710-river-rd-new-hope --dry-run
 *
 * Credentials come from ~/.om-media/ and never from the repo:
 *   hdphotohub.token   API token (GUID)
 *   b2.key             keyID on line 1, applicationKey on line 2
 *
 * Image numbers in the manifest are the contact-sheet numbers, so the
 * filtering and ordering here MUST match the scripts that built those sheets
 * or the wrong photographs get published.
 */
import { readFileSync, writeFileSync, mkdtempSync, rmSync, readdirSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import sharp from "sharp";

const LONG_EDGE = 2048; // matches the CRM's own delivery derivative
const dryRun = process.argv.includes("--dry-run");
const all = process.argv.includes("--all");
// --missing retries only what a previous run failed to upload. The big
// originals (30MB+) time out occasionally; re-uploading all of them to catch
// three is wasteful.
const onlyMissing = process.argv.includes("--missing");
const slug = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : null;
if (!slug && !all) { console.error("Usage: node scripts/sync-project-media.mjs <slug>|--all [--dry-run]"); process.exit(1); }

const expand = (p) => p.replace(/^~/, homedir());
const secret = (f) => readFileSync(join(homedir(), ".om-media", f), "utf8").trim();
const manifestNames = all
  ? readdirSync(".hdphotohub/manifests").filter((f) => f.endsWith(".json") && !f.endsWith(".result.json")).sort()
  : [`${slug}.json`];
const tmp = mkdtempSync(join(tmpdir(), "om-sync-"));
process.on("exit", () => rmSync(tmp, { recursive: true, force: true }));

/* ---------- sources ---------- */

async function hdphotohubImages(siteId) {
  const res = await fetch("https://api.hd.pics/auth/authtoken", {
    method: "POST", headers: { "hd-token": secret("hdphotohub.token"), Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`HDPhotoHub auth failed: HTTP ${res.status}`);
  const { accessToken } = await res.json();
  const detail = await fetch(`https://api.hd.pics/sites/${siteId}?expand=media`, {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
  });
  if (!detail.ok) throw new Error(`HDPhotoHub site ${siteId}: HTTP ${detail.status}`);
  const site = (await detail.json()).data ?? {};
  // Same filter and sort as hdphotohub-fetch.mjs, which numbered the sheet.
  return (site.media ?? [])
    .filter((m) => m.type === "photo" && m.status === "visible" && m.use === "sitemedia")
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    .map((m) => {
      const sized = [...(m.images ?? [])].filter((i) => i.width).sort((a, b) => a.width - b.width);
      const best = sized.find((i) => i.width >= LONG_EDGE) ?? sized[sized.length - 1];
      return { url: best?.url, label: m.name };
    });
}

function crmImages(exportPath) {
  const project = JSON.parse(readFileSync(expand(exportPath), "utf8"));
  // Same filter and sort as website-contact-sheet.mjs, which numbered that sheet.
  return (project.media ?? [])
    .filter((m) => (m.fileType ?? "").startsWith("image"))
    .map((m) => ({ url: m.publicUrl, label: m.filename }));
}

/* ---------- B2 ---------- */

async function b2Authorize() {
  const [keyId, appKey] = secret("b2.key").split(/\r?\n/);
  const basic = Buffer.from(`${keyId}:${appKey}`).toString("base64");
  const res = await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
    headers: { Authorization: `Basic ${basic}` },
  });
  if (!res.ok) throw new Error(`B2 auth failed: HTTP ${res.status} — check ~/.om-media/b2.key`);
  const body = await res.json();
  const apiUrl = body.apiInfo?.storageApi?.apiUrl ?? body.apiUrl;
  const bucketId = body.apiInfo?.storageApi?.bucketId ?? body.allowed?.bucketId;
  if (!bucketId) throw new Error("B2 key is not scoped to a single bucket — recreate it for om-media-site-assets only.");
  return { token: body.authorizationToken, apiUrl, bucketId };
}

async function b2Upload(auth, fileName, bytes) {
  const u = await fetch(`${auth.apiUrl}/b2api/v3/b2_get_upload_url`, {
    method: "POST", headers: { Authorization: auth.token, "Content-Type": "application/json" },
    body: JSON.stringify({ bucketId: auth.bucketId }),
  });
  if (!u.ok) throw new Error(`b2_get_upload_url: HTTP ${u.status}`);
  const { uploadUrl, authorizationToken } = await u.json();
  const res = await fetch(uploadUrl, {
    method: "POST",
    headers: {
      Authorization: authorizationToken,
      "X-Bz-File-Name": encodeURIComponent(fileName),
      "Content-Type": "image/jpeg",
      "Content-Length": String(bytes.length),
      "X-Bz-Content-Sha1": createHash("sha1").update(bytes).digest("hex"),
    },
    body: bytes,
  });
  if (!res.ok) throw new Error(`b2_upload_file ${fileName}: HTTP ${res.status} ${await res.text()}`);
}

/** Finished JPEGs in a local folder, in filename order (manual shoots). */
function manualImages(dir) {
  const root = dir.replace(/^~(?=\/)/, process.env.HOME ?? "~");
  return readdirSync(root)
    .filter((name) => /\.jpe?g$/i.test(name))
    .sort()
    .map((name) => ({ url: `file:${name}`, path: join(root, name), label: name }));
}

/* ---------- run ---------- */

const auth = dryRun ? null : await b2Authorize();
if (!dryRun) console.log(`B2 authorised (bucket ${auth.bucketId}).\n`);

let totalUploaded = 0;
let totalSkipped = 0;

for (const name of manifestNames) {
  const manifest = JSON.parse(readFileSync(join(".hdphotohub/manifests", name), "utf8"));
  const resultPath = join(".hdphotohub/manifests", `${manifest.slug}.result.json`);
  let previous = [];
  if (onlyMissing) {
    try { previous = JSON.parse(readFileSync(resultPath, "utf8")); } catch {}
  }
  const alreadyUp = new Set(previous.map((r) => r.dest));
  console.log(`=== ${manifest.slug} ===`);
  const result = [...previous];

  for (const shoot of manifest.shoots) {
    let pool;
    try {
      pool = shoot.source.system === "hdphotohub"
        ? await hdphotohubImages(shoot.source.siteId)
        : shoot.source.system === "manual"
          ? manualImages(shoot.source.dir)
          : crmImages(shoot.source.exportPath);
    } catch (error) {
      console.log(`  ${shoot.label}: source unavailable — ${error.message}`);
      continue;
    }
    console.log(`  ${shoot.label} (${shoot.date ?? "no date"}) — ${pool.length} available, ${shoot.select.length} selected`);

    for (const [index, pick] of shoot.select.entries()) {
      const file = `${String(index + 1).padStart(2, "0")}-${pick.name}.jpg`;
      const dest = `${manifest.b2Prefix}/${shoot.id}/${file}`;
      if (onlyMissing && alreadyUp.has(dest)) continue;
      const item = pool[pick.n - 1];
      if (!item?.url) { console.log(`    #${pick.n} MISSING in source — skipped`); totalSkipped++; continue; }
      if (dryRun) { console.log(`    #${pick.n} ${item.label} -> ${dest}`); result.push({ shootId: shoot.id, dest, label: item.label }); continue; }

      try {
        // These can be 30-40MB originals; the default timeout gives up on them.
        // Retried because large transfers get cut off intermittently ("fetch
        // failed" with no status) — observed mid-run here, where the identical
        // URL downloaded fine seconds later. Across a few hundred files that
        // is not an edge case, and an unattended backlog run must not lose a
        // photograph to one dropped connection.
        let res = item.path
          ? { ok: true, status: 200, arrayBuffer: async () => readFileSync(item.path) }
          : null;
        let lastError = null;
        for (let attempt = 0; attempt < 4 && !res; attempt += 1) {
          try {
            res = await fetch(item.url, { signal: AbortSignal.timeout(180_000) });
          } catch (error) {
            lastError = error;
            await new Promise((r) => setTimeout(r, 1000 * (attempt + 1)));
          }
        }
        if (!res) throw lastError ?? new Error("download failed");
        if (!res.ok) { console.log(`    #${pick.n} download HTTP ${res.status} — skipped`); totalSkipped++; continue; }
        const raw = join(tmp, `raw-${file}`);
        writeFileSync(raw, Buffer.from(await res.arrayBuffer()));
        // Was `sips -Z`, which exists only on macOS, so this script could only
        // ever run from Oscar's laptop — every image failed with
        // "spawnSync sips ENOENT" anywhere else. sharp does the same job
        // (longest edge to LONG_EDGE, JPEG q82) and runs on Linux too, so the
        // back catalogue can be synced unattended. `.rotate()` applies the
        // EXIF orientation, which sips did silently; without it a portrait
        // frame uploads on its side.
        await sharp(raw)
          .rotate()
          .resize(LONG_EDGE, LONG_EDGE, { fit: "inside", withoutEnlargement: true })
          .jpeg({ quality: 82 })
          .toFile(join(tmp, file));
        const bytes = readFileSync(join(tmp, file));
        await b2Upload(auth, dest, bytes);
        console.log(`    #${pick.n} -> ${file}  (${(bytes.length / 1024).toFixed(0)} KB)`);
        result.push({ shootId: shoot.id, dest, label: item.label });
        totalUploaded++;
      } catch (error) {
        console.log(`    #${pick.n} failed — ${error.message}`);
        totalSkipped++;
      }
    }
  }

  writeFileSync(resultPath, JSON.stringify(result, null, 2));
  console.log("");
}

console.log(`${dryRun ? "would upload" : "uploaded"}: ${dryRun ? "(dry run)" : totalUploaded}${totalSkipped ? `, skipped ${totalSkipped}` : ""}`);
