import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/16-devonshire-dr-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/16-devonshire-dr-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/16-devonshire-dr-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "16-devonshire-dr-new-hope",
  title: "16 Devonshire Dr, New Hope",
  description:
    "Real estate photography of 16 Devonshire Dr, a shingle-style colonial with a stone fireplace great room, walk-in closet and in-ground pool in New Hope, PA, listed by Caryn Black. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-22",
      source: { system: "hdphotohub", siteId: 198350 },
    },
  ],

  address: "16 Devonshire Dr, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 16 Devonshire Dr for Caryn Black in January 2021.",
    "The photos show a grand staircase, a great room with a floor-to-ceiling stone fireplace and arched windows, and a backyard pool framed by evergreens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Staircase with a patterned runner beside the dining room"),
    image("main", "02-photo-02.jpg", "Great room with a stone fireplace, arched windows and leather seating"),
    image("main", "03-photo-03.jpg", "Primary suite with a linear fireplace and wall-mounted TV"),
    image("main", "04-photo-04.jpg", "Walk-in closet with dark wood shelving"),
    image("main", "05-photo-05.jpg", "Bathroom with an oval mirror and glass shower"),
    image("main", "06-photo-06.jpg", "Colonial home with a landscaped front lawn"),
    image("main", "07-photo-07.jpg", "Backyard pool with a stone patio and evergreen border"),
    image("main", "08-photo-08.jpg", "Mailbox and lawn at the foot of the driveway"),
  ],
};
