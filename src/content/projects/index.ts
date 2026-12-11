import { projectDate, type Project } from "@/content/projects/types";
import { project as lakesideLowerLevelSpeakeasy } from "@/content/projects/lakeside-lower-level-speakeasy";
import { project as p2710RiverRdNewHope } from "@/content/projects/2710-river-rd-new-hope";
import { project as p123CourtStNewtown } from "@/content/projects/123-court-st-newtown";
import { project as p2203AtlanticAveLongport } from "@/content/projects/2203-atlantic-ave-longport";
import { project as wyndmoorBathroomsRolfSchroeder } from "@/content/projects/wyndmoor-bathrooms-rolf-schroeder";

/**
 * Every project, newest first. Undated projects sort last rather than first —
 * an unknown date should not outrank a known one.
 *
 * Partly generated: scripts/generate-project-pages.mjs rewrites this file from
 * .hdphotohub/selections. Hand-written projects are listed first in that
 * script so regeneration can't drop them.
 */
export const projects: Project[] = [
  lakesideLowerLevelSpeakeasy,
  p2710RiverRdNewHope,
  p123CourtStNewtown,
  p2203AtlanticAveLongport,
  wyndmoorBathroomsRolfSchroeder,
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
