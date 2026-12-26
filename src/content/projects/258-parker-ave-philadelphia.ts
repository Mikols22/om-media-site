import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/258-parker-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/258-parker-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/258-parker-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "258-parker-ave-philadelphia",
  title: "258 Parker Ave, Philadelphia",
  description:
    "Real estate photography of 258 Parker Ave, a brick townhome with a wooded rear deck in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-26",
      source: { system: "hdphotohub", siteId: 945166 },
    },
  ],

  address: "258 Parker Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 258 Parker Ave in April 2023.",
    "The listing shows a brick facade, a cozy living room, a kitchen with wood cabinets and a private deck overlooking trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome with a front lawn and trees in Philadelphia"),
    image("main", "02-photo-02.jpg", "Rear of the townhomes with decks and parking"),
    image("main", "03-photo-03.jpg", "Living area with cube shelving and a patterned rug"),
    image("main", "04-photo-04.jpg", "Living room with leather sofas and a coffee table"),
    image("main", "05-photo-05.jpg", "Rear deck with a dining set and patio heater facing woods"),
    image("main", "06-photo-06.jpg", "Kitchen with wood cabinets and a breakfast counter"),
    image("main", "07-photo-07.jpg", "Bedroom with storage shelves and a window"),
    image("main", "08-photo-08.jpg", "Bathroom with a wood vanity and a quilt on the wall"),
  ],
};
