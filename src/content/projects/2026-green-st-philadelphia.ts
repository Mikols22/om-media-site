import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2026-green-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2026-green-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2026-green-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2026-green-st-philadelphia",
  title: "2026 Green St, Philadelphia",
  description:
    "Real estate photography of 2026 Green St, a brick home on a tree-lined street in Philadelphia, PA, with a wood-and-stainless kitchen and a rear deck, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-21",
      source: { system: "hdphotohub", siteId: 940527 },
    },
  ],

  address: "2026 green st, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2026 Green St in April 2023.",
    "The listing shows a brick facade on a leafy street, a kitchen with wood cabinets and stainless appliances, bright white rooms with wide-plank floors and a white-railed deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick homes along tree-lined Green Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets, granite counters and stainless-steel appliances"),
    image("main", "03-photo-03.jpg", "Bathroom with a white tub, tiled surround and vanity"),
    image("main", "04-photo-04.jpg", "Bright empty room with grey wood floors and white walls"),
    image("main", "05-photo-05.jpg", "Hallway with a window and white walls"),
    image("main", "06-photo-06.jpg", "Laundry area with a washer and dryer"),
    image("main", "07-photo-07.jpg", "Kitchenette with white appliances and grey floors"),
    image("main", "08-photo-08.jpg", "Rear deck with white railings overlooking the neighbourhood"),
  ],
};
