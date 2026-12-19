import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/149-ridgefield-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/149-ridgefield-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/149-ridgefield-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "149-ridgefield-rd-philadelphia",
  title: "149 Ridgefield Rd, Philadelphia",
  description:
    "149 Ridgefield Rd in Philadelphia — listing photography for Mary Mazza, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-26",
      source: { system: "hdphotohub", siteId: 1025867 },
    },
  ],

  address: "149 Ridgefield Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mary Mazza's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "149 Ridgefield Rd, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "149 Ridgefield Rd, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "149 Ridgefield Rd, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "149 Ridgefield Rd, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "149 Ridgefield Rd, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "149 Ridgefield Rd, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "149 Ridgefield Rd, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "149 Ridgefield Rd, Philadelphia — photo 8"),
  ],
};
