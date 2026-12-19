import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/village-centre-washington-crossing-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/village-centre-washington-crossing-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/village-centre-washington-crossing-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "village-centre-washington-crossing-zaveta",
  title: "A Village Centre — Washington Crossing",
  description:
    "Aerial photographs of a village centre in Washington Crossing for Zaveta Custom Homes.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-08",
      source: { system: "hdphotohub", siteId: 470031 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Drone views over the commercial centre and its surroundings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Village Centre — Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "A Village Centre — Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "A Village Centre — Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "A Village Centre — Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "A Village Centre — Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "A Village Centre — Washington Crossing — photo 6"),
  ],
};
