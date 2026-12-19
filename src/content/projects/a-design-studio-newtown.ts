import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-design-studio-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-design-studio-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-design-studio-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxnzxt60008jj04rsolyps4. */
export const project: Project = {
  slug: "a-design-studio-newtown",
  title: "A Stone Hearth Kitchen — Newtown",
  description:
    "A Newtown kitchen built around a big stone hearth — oak, brass and painted cabinetry.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-05",
      source: { system: "crm", projectId: "cmnxnzxt60008jj04rsolyps4" },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Interior photography", "Social media reels"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Design",
    },
  ],

  intro: [
    "A small set from a half-day: the stone hearth, oak cabinetry and brass hardware.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Stone Hearth Kitchen — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Stone Hearth Kitchen — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Stone Hearth Kitchen — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Stone Hearth Kitchen — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Stone Hearth Kitchen — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Stone Hearth Kitchen — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Stone Hearth Kitchen — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Stone Hearth Kitchen — Newtown — photo 8"),
  ],
};
