import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-construction-moorestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-construction-moorestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-construction-moorestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-construction-moorestown",
  title: "New Construction — Moorestown",
  description:
    "A new house in Moorestown for Christine Leigh's development — white kitchen, open plan and finished lower level.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-03",
      source: { system: "hdphotohub", siteId: 219243 },
    },
  ],

  locality: "Moorestown, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Christine Leigh",
      role: "Developer",
    },
  ],

  intro: [
    "A new-build photographed for its developer, from the front elevation to the mechanicals.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "New Construction — Moorestown — photo 1"),
    image("main", "02-photo-02.jpg", "New Construction — Moorestown — photo 2"),
    image("main", "03-photo-03.jpg", "New Construction — Moorestown — photo 3"),
    image("main", "04-photo-04.jpg", "New Construction — Moorestown — photo 4"),
    image("main", "05-photo-05.jpg", "New Construction — Moorestown — photo 5"),
    image("main", "06-photo-06.jpg", "New Construction — Moorestown — photo 6"),
    image("main", "07-photo-07.jpg", "New Construction — Moorestown — photo 7"),
    image("main", "08-photo-08.jpg", "New Construction — Moorestown — photo 8"),
  ],
};
