import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2625-crabapple-cir-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2625-crabapple-cir-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2625-crabapple-cir-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2625-crabapple-cir-perkasie",
  title: "2625 Crabapple Cir, Perkasie",
  description:
    "Real estate photography of 2625 Crabapple Cir, a two-story home with a reclaimed-wood accent wall and a community playground in Perkasie, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-22",
      source: { system: "hdphotohub", siteId: 1351028 },
    },
  ],

  address: "2625 Crabapple Cir, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2625 Crabapple Cir in March 2024.",
    "The photos show a two-story home with a garage, a cozy dining room, a living room with a wood-plank accent wall, a sweet nursery, a blue bath, a deck with a grill and a nearby playground.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story home with a garage and driveway"),
    image("main", "02-photo-02.jpg", "Dining room with a wood table and wall clock"),
    image("main", "03-photo-03.jpg", "Living room with a wood-plank accent wall"),
    image("main", "04-photo-04.jpg", "Dining area with wood chairs and a window"),
    image("main", "05-photo-05.jpg", "Nursery with a white crib and soft curtains"),
    image("main", "06-photo-06.jpg", "Bathroom with blue walls and a white vanity"),
    image("main", "07-photo-07.jpg", "Deck with a grill and wooded backyard"),
    image("main", "08-photo-08.jpg", "Community playground near the home"),
  ],
};
