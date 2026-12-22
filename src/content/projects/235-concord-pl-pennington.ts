import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/235-concord-pl-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/235-concord-pl-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/235-concord-pl-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "235-concord-pl-pennington",
  title: "235 Concord Pl, Pennington",
  description:
    "Real estate photography of 235 Concord Pl, a brick-front home with hardwood floors throughout in Pennington, NJ, listed by Tara DiBianca of Coldwell Banker Hearthside and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-30",
      source: { system: "hdphotohub", siteId: 1753957 },
    },
  ],

  address: "235 Concord Pl, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca-Coldwell Banker Hearthside",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 235 Concord Pl in September 2024.",
    "The photos show a brick-front home with an attached garage, an open entry, a kitchen with wood cabinets, bright rooms with hardwood floors, a laundry room and a bath with a jetted tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front home with an attached garage and green lawn"),
    image("main", "02-photo-02.jpg", "Entry with a staircase, white doors and hardwood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and a ceiling fan"),
    image("main", "04-photo-04.jpg", "Breakfast area with sliding doors and an island"),
    image("main", "05-photo-05.jpg", "Laundry room with a washer and dryer"),
    image("main", "06-photo-06.jpg", "Empty room with hardwood floors and bright windows"),
    image("main", "07-photo-07.jpg", "Bathroom with a corner tub and dark vanity"),
    image("main", "08-photo-08.jpg", "Rear of the home with a lawn and trees"),
  ],
};
