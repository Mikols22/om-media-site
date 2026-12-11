import { projectDate, type Project } from "@/content/projects/types";
import { project as lakesideLowerLevelSpeakeasy } from "@/content/projects/lakeside-lower-level-speakeasy";
import { project as riverRdNewHope } from "@/content/projects/2710-river-rd-new-hope";

/**
 * Every project, newest first. Undated projects sort last rather than first —
 * an unknown date should not outrank a known one.
 *
 * Hand-maintained for now. Once the CRM exposes published projects this file
 * is generated from that, keyed on the same slugs.
 */
export const projects: Project[] = [riverRdNewHope, lakesideLowerLevelSpeakeasy].sort((a, b) => {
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
