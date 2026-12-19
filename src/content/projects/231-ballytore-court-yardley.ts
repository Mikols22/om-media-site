import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/231-ballytore-court-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/231-ballytore-court-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/231-ballytore-court-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "231-ballytore-court-yardley",
  title: "231 Ballytore Court, Yardley",
  description:
    "231 Ballytore Court in Yardley — listing photography for Beth Danese, January 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-14",
      source: { system: "hdphotohub", siteId: 197179 },
    },
  ],

  address: "231 Ballytore Court, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in January 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "231 Ballytore Court, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "231 Ballytore Court, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "231 Ballytore Court, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "231 Ballytore Court, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "231 Ballytore Court, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "231 Ballytore Court, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "231 Ballytore Court, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "231 Ballytore Court, Yardley — photo 8"),
  ],
};
