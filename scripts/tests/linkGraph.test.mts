// Exercises the real selection used by RelatedProjects. An "orphan" here is a
// page search can reach only from /work — the condition the component exists
// to fix — so this checks both directions: every page links out, and every
// page is linked to.
import { projects } from "../../src/content/projects";
import { selectRelated } from "../../src/lib/relatedProjects";

const out = new Map(projects.map((p) => [p.slug, selectRelated(p, projects).map((r) => r.slug)]));

const noOutbound = [...out].filter(([, v]) => v.length < 3).map(([k]) => k);
const linkedTo = new Set([...out.values()].flat());
const neverLinked = projects.map((p) => p.slug).filter((s) => !linkedTo.has(s));

const counts = [...linkedTo].map((s) => [...out.values()].filter((v) => v.includes(s)).length);
const max = Math.max(...counts, 0);

const seen = new Set<string>(); const q = [projects[0]!.slug];
while (q.length) { const s = q.pop()!; if (seen.has(s)) continue; seen.add(s); for (const n of out.get(s) ?? []) q.push(n); }

console.log(`  projects:                 ${projects.length}`);
console.log(`  with fewer than 3 links:  ${noOutbound.length}${noOutbound.length ? " -> " + noOutbound.join(", ") : ""}`);
console.log(`  never linked TO:          ${neverLinked.length}${neverLinked.length ? " -> " + neverLinked.slice(0,6).join(", ") : ""}`);
console.log(`  most inbound on one page: ${max}`);
console.log(`  reachable by crawling from one project: ${seen.size}/${projects.length}`);

const ok = noOutbound.length === 0 && neverLinked.length === 0;
console.log(ok ? "\n  PASS — no dead ends, no orphans" : "\n  FAIL");
process.exit(ok ? 0 : 1);
