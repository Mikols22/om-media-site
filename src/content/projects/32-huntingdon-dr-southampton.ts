import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/32-huntingdon-dr-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/32-huntingdon-dr-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/32-huntingdon-dr-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "32-huntingdon-dr-southampton",
  title: "32 Huntingdon Dr, Southampton",
  description:
    "Real estate photography of 32 Huntingdon Dr, a brick-front colonial with a deck and wooded backyard in Southampton, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-29",
      source: { system: "hdphotohub", siteId: 638249 },
    },
  ],

  address: "32 Huntingdon Dr, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 32 Huntingdon Dr in June 2022.",
    "The photos show a brick-front colonial with a two-car garage, a living room with a red sectional, a wood kitchen with an island, a home office and a backyard deck bordered by evergreens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial with a two-car garage"),
    image("main", "02-photo-02.jpg", "Living room with a red sectional and patterned rug"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a breakfast bar"),
    image("main", "04-photo-04.jpg", "Backyard deck and evergreens"),
    image("main", "05-photo-05.jpg", "Laundry room with a washer and dryer"),
    image("main", "06-photo-06.jpg", "Bathroom with a peach-toned tub"),
    image("main", "07-photo-07.jpg", "Home office with a desk and pink curtains"),
    image("main", "08-photo-08.jpg", "Living room with a white sofa and framed art"),
  ],
};
