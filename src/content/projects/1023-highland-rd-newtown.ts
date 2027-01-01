import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1023-highland-rd-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1023-highland-rd-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1023-highland-rd-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1023-highland-rd-newtown",
  title: "1023 Highland Rd, Newtown",
  description:
    "Real estate photography of 1023 Highland Rd, a stone-and-stucco home with a curved staircase and formal dining room in Newtown, PA, listed by Doug Pearson.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-19",
      source: { system: "hdphotohub", siteId: 249584 },
    },
  ],

  address: "1023 Highland Rd, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Doug Pearson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1023 Highland Rd in Newtown in April 2021.",
    "A two-story foyer with a curved staircase and chandelier, columned entries, a formal dining room and a finished lower level stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story foyer with a curved staircase and chandelier"),
    image("main", "02-photo-02.jpg", "Entry with white columns and an armoire"),
    image("main", "03-photo-03.jpg", "Dining room with white built-ins and a chandelier"),
    image("main", "04-photo-04.jpg", "Finished lower level with a fireplace and bar"),
    image("main", "05-photo-05.jpg", "Formal dining room with red walls and a chandelier"),
    image("main", "06-photo-06.jpg", "Bedroom with a vanity and colourful decor"),
    image("main", "07-photo-07.jpg", "Bedroom with white built-in drawers"),
    image("main", "08-photo-08.jpg", "Stone-and-stucco facade with landscaped walkway"),
  ],
};
