import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/584-geigel-hill-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/584-geigel-hill-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/584-geigel-hill-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "584-geigel-hill-rd-ottsville",
  title: "584 Geigel Hill Rd, Ottsville",
  description:
    "584 Geigel Hill Rd in Ottsville — listing photography for Nancy Bousum, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 583540 },
    },
  ],

  address: "584 Geigel Hill Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nancy Bousum",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Nancy Bousum's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "584 Geigel Hill Rd, Ottsville — photo 1"),
    image("main", "02-photo-02.jpg", "584 Geigel Hill Rd, Ottsville — photo 2"),
    image("main", "03-photo-03.jpg", "584 Geigel Hill Rd, Ottsville — photo 3"),
    image("main", "04-photo-04.jpg", "584 Geigel Hill Rd, Ottsville — photo 4"),
    image("main", "05-photo-05.jpg", "584 Geigel Hill Rd, Ottsville — photo 5"),
    image("main", "06-photo-06.jpg", "584 Geigel Hill Rd, Ottsville — photo 6"),
    image("main", "07-photo-07.jpg", "584 Geigel Hill Rd, Ottsville — photo 7"),
    image("main", "08-photo-08.jpg", "584 Geigel Hill Rd, Ottsville — photo 8"),
  ],
};
