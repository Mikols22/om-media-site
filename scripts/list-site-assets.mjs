#!/usr/bin/env node
// List what is actually in the B2 assets bucket, under a prefix.
//
//   node scripts/list-site-assets.mjs                      folders at the top level
//   node scripts/list-site-assets.mjs Galleries/            folders under Galleries/
//   node scripts/list-site-assets.mjs Galleries/zaveta/ --files   every key under it
//
// Why this exists: the bridge Claude works through cannot reach Backblaze —
// only a terminal on this machine can — so finding out what is in the bucket
// has to happen here. The full key list is written to .b2-listing.txt
// (gitignored) for Claude to read; the console prints counts only, so the
// output is safe to paste into a chat.
//
// Credentials come from ~/.om-media/b2.key, two lines, key id then
// application key — the same file sync-project-media.mjs and
// upload-site-assets.mjs use. Nothing is read from the repo or printed.
import { readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const wantFiles = args.includes("--files");
const prefix = args.find((a) => !a.startsWith("--")) ?? "";

let KEY_ID, KEY;
try {
  [KEY_ID, KEY] = readFileSync(join(homedir(), ".om-media", "b2.key"), "utf8")
    .trim()
    .split(/\r?\n/);
} catch {
  console.error("Could not read ~/.om-media/b2.key (key id line one, application key line two).");
  process.exit(1);
}

const BUCKET = "om-media-site-assets";

const auth = await fetch("https://api.backblazeb2.com/b2api/v3/b2_authorize_account", {
  headers: { Authorization: `Basic ${Buffer.from(`${KEY_ID}:${KEY}`).toString("base64")}` },
}).then((r) => r.json());

const apiUrl = auth.apiInfo?.storageApi?.apiUrl ?? auth.apiUrl;
const bucketId = auth.apiInfo?.storageApi?.bucketId ?? auth.allowed?.bucketId;
if (!apiUrl || !bucketId) {
  console.error("Authorised, but the key is not scoped to a single bucket. Expected", BUCKET);
  process.exit(1);
}

const keys = [];
let startFileName = null;
do {
  const res = await fetch(`${apiUrl}/b2api/v3/b2_list_file_names`, {
    method: "POST",
    headers: { Authorization: auth.authorizationToken, "Content-Type": "application/json" },
    body: JSON.stringify({
      bucketId,
      prefix,
      maxFileCount: 10000,
      startFileName,
      // Without --files, collapse each folder to one entry: far fewer
      // round trips when you only want to know what is there.
      ...(wantFiles ? {} : { delimiter: "/" }),
    }),
  });
  const body = await res.json();
  if (!res.ok) {
    console.error("List failed:", body.code ?? res.status, body.message ?? "");
    process.exit(1);
  }
  for (const f of body.files) keys.push(f.fileName);
  startFileName = body.nextFileName;
} while (startFileName);

writeFileSync(".b2-listing.txt", keys.join("\n") + "\n", "utf8");

console.log(`prefix: ${prefix || "(root)"}`);
console.log(`${keys.length} ${wantFiles ? "files" : "entries"} -> .b2-listing.txt`);
if (!wantFiles) {
  for (const k of keys) console.log("  " + k);
} else {
  const byFolder = new Map();
  for (const k of keys) {
    const folder = k.slice(0, k.lastIndexOf("/") + 1) || "(root)";
    byFolder.set(folder, (byFolder.get(folder) ?? 0) + 1);
  }
  for (const [folder, n] of [...byFolder].sort()) console.log(`  ${n.toString().padStart(5)}  ${folder}`);
}
