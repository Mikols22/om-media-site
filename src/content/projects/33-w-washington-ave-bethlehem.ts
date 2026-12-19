import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/33-w-washington-ave-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/33-w-washington-ave-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/33-w-washington-ave-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "33-w-washington-ave-bethlehem",
  title: "33 W Washington Ave, Bethlehem",
  description:
    "33 W Washington Ave in Bethlehem — listing photography for Jenna Busik, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-06",
      source: { system: "hdphotohub", siteId: 644157 },
    },
  ],

  address: "33 W Washington Ave, Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jenna Busik",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jenna Busik's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "33 W Washington Ave, Bethlehem — photo 1"),
    image("main", "02-photo-02.jpg", "33 W Washington Ave, Bethlehem — photo 2"),
    image("main", "03-photo-03.jpg", "33 W Washington Ave, Bethlehem — photo 3"),
    image("main", "04-photo-04.jpg", "33 W Washington Ave, Bethlehem — photo 4"),
    image("main", "05-photo-05.jpg", "33 W Washington Ave, Bethlehem — photo 5"),
    image("main", "06-photo-06.jpg", "33 W Washington Ave, Bethlehem — photo 6"),
    image("main", "07-photo-07.jpg", "33 W Washington Ave, Bethlehem — photo 7"),
    image("main", "08-photo-08.jpg", "33 W Washington Ave, Bethlehem — photo 8"),
  ],
};
