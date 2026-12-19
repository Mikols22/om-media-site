import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/549-berkley-pl-lower-salford-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/549-berkley-pl-lower-salford-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/549-berkley-pl-lower-salford-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "549-berkley-pl-lower-salford-township",
  title: "549 Berkley Pl, Lower Salford Township",
  description:
    "549 Berkley Pl in Lower Salford Township — listing photography for Cary Simons, June 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-14",
      source: { system: "hdphotohub", siteId: 617657 },
    },
  ],

  address: "549 Berkley Pl, Lower Salford Township, PA",
  locality: "Lower Salford Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in June 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "549 Berkley Pl, Lower Salford Township — photo 1"),
    image("main", "02-photo-02.jpg", "549 Berkley Pl, Lower Salford Township — photo 2"),
    image("main", "03-photo-03.jpg", "549 Berkley Pl, Lower Salford Township — photo 3"),
    image("main", "04-photo-04.jpg", "549 Berkley Pl, Lower Salford Township — photo 4"),
    image("main", "05-photo-05.jpg", "549 Berkley Pl, Lower Salford Township — photo 5"),
    image("main", "06-photo-06.jpg", "549 Berkley Pl, Lower Salford Township — photo 6"),
    image("main", "07-photo-07.jpg", "549 Berkley Pl, Lower Salford Township — photo 7"),
    image("main", "08-photo-08.jpg", "549 Berkley Pl, Lower Salford Township — photo 8"),
  ],
};
