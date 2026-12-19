import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-stone-house-renovation-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-stone-house-renovation-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-stone-house-renovation-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbt8zw00ij3mnpeu3rcd26. */
export const project: Project = {
  slug: "a-stone-house-renovation-new-hope",
  title: "A Stone House Renovation — New Hope",
  description:
    "A renovated stone house outside New Hope — reclaimed wood, a calm bedroom and a new entry.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-27",
      source: { system: "crm", projectId: "cmnnbt8zw00ij3mnpeu3rcd26" },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Interior photography", "Social media content"],

  credits: [
    {
      name: "Steve Turbyfill",
      role: "Builder",
      company: "Freedom General Contracting",
    },
  ],

  intro: [
    "Social content for the builder covering the finished rooms of a careful renovation.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Stone House Renovation — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Stone House Renovation — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Stone House Renovation — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Stone House Renovation — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Stone House Renovation — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Stone House Renovation — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Stone House Renovation — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Stone House Renovation — New Hope — photo 8"),
    image("main", "09-photo-09.jpg", "A Stone House Renovation — New Hope — photo 9"),
    image("main", "10-photo-10.jpg", "A Stone House Renovation — New Hope — photo 10"),
  ],
};
