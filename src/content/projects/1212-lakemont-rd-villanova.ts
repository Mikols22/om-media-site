import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1212-lakemont-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1212-lakemont-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1212-lakemont-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1212-lakemont-rd-villanova",
  title: "1212 Lakemont Rd, Villanova",
  description:
    "1212 Lakemont Rd in Villanova — listing photography for Ali Ogelsby, July 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-20",
      source: { system: "hdphotohub", siteId: 320749 },
    },
  ],

  address: "1212 Lakemont Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Ogelsby's listing in July 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1212 Lakemont Rd, Villanova — photo 1"),
    image("main", "02-photo-02.jpg", "1212 Lakemont Rd, Villanova — photo 2"),
    image("main", "03-photo-03.jpg", "1212 Lakemont Rd, Villanova — photo 3"),
    image("main", "04-photo-04.jpg", "1212 Lakemont Rd, Villanova — photo 4"),
    image("main", "05-photo-05.jpg", "1212 Lakemont Rd, Villanova — photo 5"),
    image("main", "06-photo-06.jpg", "1212 Lakemont Rd, Villanova — photo 6"),
    image("main", "07-photo-07.jpg", "1212 Lakemont Rd, Villanova — photo 7"),
    image("main", "08-photo-08.jpg", "1212 Lakemont Rd, Villanova — photo 8"),
  ],
};
