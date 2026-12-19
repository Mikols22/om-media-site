import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/132-parsons-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/132-parsons-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/132-parsons-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "132-parsons-ln-newtown",
  title: "132 Parsons Ln, Newtown",
  description:
    "A brick colonial in Newtown on a wide lot — a two-storey foyer, a sunroom with a piano, a stone fireplace in the family room.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-12",
      source: { system: "hdphotohub", siteId: 2802438 },
    },
  ],

  address: "132 Parsons Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed after a snowfall, which is a gift for a brick house: the exteriors are clean and bright and the twilight frame glows. Inside the house is big and orderly, so the rooms are shot from their corners to show the sequence from the two-storey foyer through the sunroom and kitchen to the family room.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at dusk in the snow"),
    image("main", "02-front.jpg", "The brick front"),
    image("main", "03-aerial.jpg", "The house and its lot from the air"),
    image("main", "04-foyer.jpg", "The two-storey foyer and stair"),
    image("main", "05-sunroom.jpg", "A sunroom with a grand piano"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-family-room.jpg", "The family room and its stone fireplace"),
    image("main", "08-kitchen.jpg", "The kitchen and island"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-primary-bath.jpg", "The primary bath and its tub"),
  ],
};
