import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/102-ravenwood-pl-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/102-ravenwood-pl-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/102-ravenwood-pl-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "102-ravenwood-pl-north-wales",
  title: "102 Ravenwood Pl, North Wales",
  description:
    "Real estate photography of 102 Ravenwood Pl, a home with an open kitchen and a backyard patio in North Wales, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-11",
      source: { system: "hdphotohub", siteId: 1521560 },
    },
  ],

  address: "102 Ravenwood Pl, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 102 Ravenwood Pl in June 2024.",
    "The photos show the home on a green lawn, a wood staircase, an open kitchen with stainless appliances, a walk-in closet, a loft with an arched window and a patio with seating.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a green lawn and mature trees"),
    image("main", "02-photo-02.jpg", "Entry with a wood staircase and framed art"),
    image("main", "03-photo-03.jpg", "Kitchen with stainless appliances and an island"),
    image("main", "04-photo-04.jpg", "Hallway with a staircase and framed artwork"),
    image("main", "05-photo-05.jpg", "Walk-in closet with hanging clothes"),
    image("main", "06-photo-06.jpg", "Loft with an arched window and carpet"),
    image("main", "07-photo-07.jpg", "Backyard patio with seating and a fire pit"),
    image("main", "08-photo-08.jpg", "Bathroom with a white vanity and framed art"),
  ],
};
