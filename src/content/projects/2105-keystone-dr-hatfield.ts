import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2105-keystone-dr-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2105-keystone-dr-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2105-keystone-dr-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2105-keystone-dr-hatfield",
  title: "2105 Keystone Dr, Hatfield",
  description:
    "Real estate photography of 2105 Keystone Dr, a brick colonial with a two-story family room and in-ground pool in Hatfield, PA, listed by Ali Jankowski and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-12",
      source: { system: "hdphotohub", siteId: 1288784 },
    },
  ],

  address: "2105 Keystone Dr, Hatfield, PA",
  locality: "Hatfield, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 2105 Keystone Dr in February 2024.",
    "The photos show a brick-front colonial, a living room with blue walls, a kitchen with wood cabinets and stainless appliances, a two-story family room with a fireplace, a bath with a soaking tub and glass shower, and a stone-edged pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-front colonial with a broad lawn"),
    image("main", "02-photo-02.jpg", "Living room with blue walls and striped chairs"),
    image("main", "03-photo-03.jpg", "Kitchen with wood cabinets and stainless appliances"),
    image("main", "04-photo-04.jpg", "Two-story family room with tall windows and a fireplace"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and glass shower"),
    image("main", "06-photo-06.jpg", "Vanity with framed mirrors and shuttered window"),
    image("main", "07-photo-07.jpg", "Stone patio with views over the neighborhood"),
    image("main", "08-photo-08.jpg", "In-ground pool with a stone waterfall"),
  ],
};
