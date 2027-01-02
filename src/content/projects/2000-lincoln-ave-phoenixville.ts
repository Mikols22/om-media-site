import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2000-lincoln-ave-phoenixville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2000-lincoln-ave-phoenixville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2000-lincoln-ave-phoenixville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2000-lincoln-ave-phoenixville",
  title: "2000 Lincoln Ave, Phoenixville",
  description:
    "Real estate photography of 2000 Lincoln Ave, a loft condo in a converted brick factory with exposed beams, brick walls and a fitness room in Phoenixville, PA, listed by Ryan Cortez. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-07",
      source: { system: "hdphotohub", siteId: 184879 },
    },
  ],

  address: "2000 Lincoln Ave, Phoenixville, PA",
  locality: "Phoenixville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2000 Lincoln Ave for Ryan Cortez in December 2020.",
    "The photos show a brick mill building, a loft with exposed ceiling joists and brick, a kitchen with wood cabinets and granite, and the building's fitness room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Long brick mill building with parking"),
    image("main", "02-photo-02.jpg", "Loft living space with exposed ceiling and brick wall"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a granite island"),
    image("main", "04-photo-04.jpg", "Room with dark beamed ceiling and tall windows"),
    image("main", "05-photo-05.jpg", "Kitchen with stainless refrigerator and a white door"),
    image("main", "06-photo-06.jpg", "Bathroom with a stacked washer and dryer"),
    image("main", "07-photo-07.jpg", "Fitness room with exercise machines"),
    image("main", "08-photo-08.jpg", "Brick building facade with parked cars"),
  ],
};
