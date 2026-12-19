import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/49-frankenfield-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/49-frankenfield-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/49-frankenfield-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "49-frankenfield-rd-ottsville",
  title: "49 Frankenfield Rd, Ottsville",
  description:
    "49 Frankenfield Rd in Ottsville — listing photography for Cary Simons, June 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-14",
      source: { system: "hdphotohub", siteId: 282996 },
    },
  ],

  address: "49 Frankenfield Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in June 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "49 Frankenfield Rd, Ottsville — photo 1"),
    image("main", "02-photo-02.jpg", "49 Frankenfield Rd, Ottsville — photo 2"),
    image("main", "03-photo-03.jpg", "49 Frankenfield Rd, Ottsville — photo 3"),
    image("main", "04-photo-04.jpg", "49 Frankenfield Rd, Ottsville — photo 4"),
    image("main", "05-photo-05.jpg", "49 Frankenfield Rd, Ottsville — photo 5"),
    image("main", "06-photo-06.jpg", "49 Frankenfield Rd, Ottsville — photo 6"),
    image("main", "07-photo-07.jpg", "49 Frankenfield Rd, Ottsville — photo 7"),
    image("main", "08-photo-08.jpg", "49 Frankenfield Rd, Ottsville — photo 8"),
  ],
};
