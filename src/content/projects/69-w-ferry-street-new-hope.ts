import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/69-w-ferry-street-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/69-w-ferry-street-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/69-w-ferry-street-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "69-w-ferry-street-new-hope",
  title: "69 W Ferry Street, New Hope",
  description:
    "Real estate photography of 69 W Ferry Street, a stone home with exposed ceiling beams, warm wood cabinetry and a spiral staircase in New Hope, PA, listed by Jeff Lavine. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-15",
      source: { system: "hdphotohub", siteId: 198768 },
    },
  ],

  address: "69 W Ferry Street, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 69 W Ferry Street for Jeff Lavine in February 2021.",
    "The photos feature a stone facade, beamed ceilings throughout, a kitchen with wood cabinetry and a wooden spiral staircase.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home along a snowy street"),
    image("main", "02-photo-02.jpg", "Living room with exposed beams and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets, beamed ceiling and an island"),
    image("main", "04-photo-04.jpg", "Dining room with a round table, blue walls and copper curtains"),
    image("main", "05-photo-05.jpg", "Sitting area with a window seat and colourful art"),
    image("main", "06-photo-06.jpg", "Room with beamed ceiling and wall of white closets"),
    image("main", "07-photo-07.jpg", "Wooden spiral staircase seen from above"),
    image("main", "08-photo-08.jpg", "Snowy hillside and tracks near the home"),
  ],
};
