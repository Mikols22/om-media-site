#!/usr/bin/env node
// Work out how /sites/search paginates, instead of guessing at it.
//
//   node scripts/hdphotohub-probe-paging.mjs
//
// Asks for a small page, then re-asks with each plausible offset parameter and
// reports which one actually moves the window. Prints site ids only — no
// client names — so the output is safe to paste into a chat.
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const API = "https://api.hd.pics";
const token = readFileSync(join(homedir(), ".om-media", "hdphotohub.token"), "utf8").trim();

const auth = await fetch(`${API}/auth/authtoken`, {
  method: "POST",
  headers: { "hd-token": token, Accept: "application/json" },
});
if (!auth.ok) { console.error(`Auth failed: HTTP ${auth.status}`); process.exit(1); }
const jwt = (await auth.json()).accessToken;

const call = async (qs) => {
  const res = await fetch(`${API}/sites/search?${qs}`, {
    headers: { Authorization: `Bearer ${jwt}`, Accept: "application/json" },
  });
  if (!res.ok) return { error: `HTTP ${res.status}` };
  return res.json();
};

const base = "search=&quantity=5&expand=mediacount";
const first = await call(base);
const ids = (d) => (d.data ?? []).map((s) => s.siteId).join(",");

console.log(`  baseline            -> ${ids(first)}`);
console.log(`  response keys       -> ${Object.keys(first).join(", ")}`);
console.log(`  nextPage value      -> ${JSON.stringify(first.nextPage)}`);
if (first.total ?? first.count ?? first.totalCount) {
  console.log(`  total reported      -> ${first.total ?? first.count ?? first.totalCount}`);
}
console.log();

for (const param of ["start", "offset", "page", "from", "skip", "startIndex", "nextPage"]) {
  const got = await call(`${base}&${param}=5`);
  const list = ids(got);
  const moved = list && list !== ids(first);
  console.log(`  ${param.padEnd(12)}=5  -> ${got.error ?? list}${moved ? "   <-- MOVES" : ""}`);
}
