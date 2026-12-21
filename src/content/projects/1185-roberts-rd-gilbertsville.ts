import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1185-roberts-rd-gilbertsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1185-roberts-rd-gilbertsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1185-roberts-rd-gilbertsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1185-roberts-rd-gilbertsville",
  title: "1185 Roberts Rd, Gilbertsville",
  description:
    "Real estate photography of 1185 Roberts Rd, a colonial with a white kitchen, a fireplace family room and an in-ground pool in Gilbertsville, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-24",
      source: { system: "hdphotohub", siteId: 2071906 },
    },
  ],

  address: "1185 Roberts Rd, Gilbertsville, PA",
  locality: "Gilbertsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1185 Roberts Rd in Gilbertsville in March 2025.",
    "The photos show the colonial on a broad lawn, a dining room off the staircase, a family room with a fireplace, a white kitchen with an island, a calm primary bedroom and a deck beside the pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a broad lawn under blue sky"),
    image("main", "02-photo-02.jpg", "Dining room beside the staircase with a chandelier"),
    image("main", "03-photo-03.jpg", "Family room with a fireplace, recliners and mounted television"),
    image("main", "04-photo-04.jpg", "White kitchen with an island, stools and stainless appliances"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity and window"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and grey bedding"),
    image("main", "07-photo-07.jpg", "Powder room with a white vanity"),
    image("main", "08-photo-08.jpg", "Deck with a dining table overlooking the covered pool"),
  ],
};
