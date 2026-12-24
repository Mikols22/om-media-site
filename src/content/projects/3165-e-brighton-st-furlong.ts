import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3165-e-brighton-st-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3165-e-brighton-st-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3165-e-brighton-st-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3165-e-brighton-st-furlong",
  title: "3165 E Brighton St, Furlong",
  description:
    "Real estate photography of 3165 E Brighton St, a brick-front townhome with a wood kitchen and a rear deck in Furlong, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1142759 },
    },
  ],

  address: "3165 E Brighton St, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3165 E Brighton St in September 2023.",
    "The photos show a brick-front townhome with garages, a rear deck, a living room with leather seating and colourful decor, a wood kitchen with an island, bright bedrooms and a deck overlooking open fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of brick-front townhomes with garages"),
    image("main", "02-photo-02.jpg", "Rear of the townhome with a deck"),
    image("main", "03-photo-03.jpg", "Living room with leather seating and a tapestry"),
    image("main", "04-photo-04.jpg", "Wood kitchen with an island and pendant lights"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and white bed"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood double vanity"),
    image("main", "07-photo-07.jpg", "Home office with a desk and patterned rug"),
    image("main", "08-photo-08.jpg", "Deck with white railings overlooking open fields"),
  ],
};
