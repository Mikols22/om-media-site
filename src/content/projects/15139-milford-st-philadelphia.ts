import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15139-milford-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15139-milford-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15139-milford-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15139-milford-st-philadelphia",
  title: "15139 Milford St, Philadelphia",
  description:
    "Real estate photography of 15139 Milford St, a brick twin in Northeast Philadelphia, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2025",
      date: "2025-08-19",
      source: { system: "hdphotohub", siteId: 2471442 },
    },
  ],

  address: "15139 Milford St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia home in August 2025.",
    "A well-kept brick twin with a garage, dining room, bright living room and a fenced yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick twin at 15139 Milford St"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table"),
    image("main", "03-photo-03.jpg", "Living room with a blue sofa"),
    image("main", "04-photo-04.jpg", "White kitchen"),
    image("main", "05-photo-05.jpg", "Bath with patterned tile"),
    image("main", "06-photo-06.jpg", "Lower level with laundry"),
    image("main", "07-photo-07.jpg", "Backyard lawn"),
    image("main", "08-photo-08.jpg", "Rear of the home and steps"),
  ],
};
