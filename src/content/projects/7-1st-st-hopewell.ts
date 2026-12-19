import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-1st-st-hopewell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-1st-st-hopewell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-1st-st-hopewell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-1st-st-hopewell",
  title: "7 1st St, Hopewell",
  description:
    "7 1st St in Hopewell — listing photography for Ally Steffens, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-12",
      source: { system: "hdphotohub", siteId: 1327201 },
    },
  ],

  address: "7 1st St, Hopewell, NJ",
  locality: "Hopewell, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ally Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ally Steffens's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7 1st St, Hopewell — photo 1"),
    image("main", "02-photo-02.jpg", "7 1st St, Hopewell — photo 2"),
    image("main", "03-photo-03.jpg", "7 1st St, Hopewell — photo 3"),
    image("main", "04-photo-04.jpg", "7 1st St, Hopewell — photo 4"),
    image("main", "05-photo-05.jpg", "7 1st St, Hopewell — photo 5"),
    image("main", "06-photo-06.jpg", "7 1st St, Hopewell — photo 6"),
    image("main", "07-photo-07.jpg", "7 1st St, Hopewell — photo 7"),
    image("main", "08-photo-08.jpg", "7 1st St, Hopewell — photo 8"),
  ],
};
