import type { Project } from "@/content/projects/types";

/**
 * Picks the three projects shown at the foot of a project page.
 *
 * Lives here rather than in the component so the link-graph test can exercise
 * the real selection. A test that reimplements the rule proves only that the
 * copy agrees with itself.
 *
 * Ranking: same category AND same locality first (a Doylestown listing beside
 * other Doylestown listings is both the most useful pairing and the strongest
 * local signal), then same category anywhere, then same locality.
 *
 * The rotation matters more than it looks. Sorting the candidates and taking
 * the top three gives all eighty real-estate pages the same three neighbours:
 * a handful of projects collect every inbound link and the rest collect none,
 * which is worse for search than no links at all. Offsetting each project's
 * window into the pool by its own position spreads inbound links and makes the
 * graph connected rather than clustered. A project whose pool is short — the
 * only one in its category, say — is topped up from everything else, so no
 * page is ever a dead end.
 *
 * Relevance alone still leaves orphans: the only Events project, the only
 * Golf Courses one, anything whose locality appears once. Nothing scores
 * against them, so nothing ever links to them, and a page with no inbound
 * link is invisible to a crawler following links. The last of the three slots
 * is therefore a plain round-robin step to the next project in the list. That
 * single rule makes the graph a cycle through every project, which guarantees
 * each one at least one inbound link and makes the whole set reachable from
 * any starting point. It costs a third of one row on pages where the
 * neighbour is unrelated, which is a cheap price for the property.
 */
export function score(candidate: Project, current: Project): number {
  const sharesCategory = candidate.industries.some((i) => current.industries.includes(i));
  const sharesLocality = candidate.locality === current.locality;
  if (sharesCategory && sharesLocality) return 3;
  if (sharesCategory) return 2;
  if (sharesLocality) return 1;
  return 0;
}

function latest(project: Project): string {
  const dates = project.shoots.map((shoot) => shoot.date).filter(Boolean) as string[];
  return dates.sort().at(-1) ?? "";
}

export function selectRelated(project: Project, all: Project[], count = 3): Project[] {
  const position = Math.max(0, all.findIndex((c) => c.slug === project.slug));
  const others = all.filter((c) => c.slug !== project.slug);

  const ranked = others
    .filter((c) => score(c, project) > 0)
    .sort((a, b) => score(b, project) - score(a, project) || latest(b).localeCompare(latest(a)));

  const window = (pool: Project[], want: number) =>
    pool.length === 0
      ? []
      : Array.from({ length: Math.min(want, pool.length) }, (_, i) => pool[(position + i) % pool.length]!);

  // Reserve the last slot for the round-robin neighbour (see above), so the
  // first slots stay relevance-ranked.
  const neighbour = all.length > 1 ? all[(position + 1) % all.length]! : undefined;
  const reserve = neighbour && neighbour.slug !== project.slug ? 1 : 0;

  const picked = window(ranked, Math.max(0, count - reserve));
  const chosen = new Set(picked.map((p) => p.slug));

  if (neighbour && neighbour.slug !== project.slug && !chosen.has(neighbour.slug)) {
    picked.push(neighbour);
    chosen.add(neighbour.slug);
  }

  if (picked.length < count) {
    picked.push(...window(others.filter((c) => !chosen.has(c.slug)), count - picked.length));
  }
  return picked.slice(0, count);
}
