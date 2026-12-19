import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/princeton-build-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/princeton-build-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/princeton-build-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "princeton-build-zaveta",
  title: "A Princeton Build in Progress",
  description:
    "A large new house going up in Princeton for Zaveta Custom Homes, photographed from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-13",
      source: { system: "hdphotohub", siteId: 226140 },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Progress aerials of the brick house under construction and its neighbourhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Princeton Build in Progress — photo 1"),
    image("main", "02-photo-02.jpg", "A Princeton Build in Progress — photo 2"),
    image("main", "03-photo-03.jpg", "A Princeton Build in Progress — photo 3"),
    image("main", "04-photo-04.jpg", "A Princeton Build in Progress — photo 4"),
    image("main", "05-photo-05.jpg", "A Princeton Build in Progress — photo 5"),
    image("main", "06-photo-06.jpg", "A Princeton Build in Progress — photo 6"),
  ],
};
