import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1824-forest-grove-rd-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1824-forest-grove-rd-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1824-forest-grove-rd-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1824-forest-grove-rd-furlong",
  title: "1824 Forest Grove Rd, Furlong",
  description:
    "Real estate photography of 1824 Forest Grove Rd, a blue farmhouse with a red cottage in the garden in Furlong, PA, listed by Jeff Lavine and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-11",
      source: { system: "hdphotohub", siteId: 923613 },
    },
  ],

  address: "1824 Forest Grove Rd, Furlong, PA",
  locality: "Furlong, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jeff Lavine",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1824 Forest Grove Rd in April 2023.",
    "The listing shows a blue farmhouse on a leafy corner, an open dining and living area, a kitchen with a butcher-block island, a calm bedroom and a red outbuilding beside a green lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue farmhouse with a front porch on a leafy road in Furlong"),
    image("main", "02-photo-02.jpg", "Dining and living area with a wood table and blue sofa"),
    image("main", "03-photo-03.jpg", "Kitchen with a butcher-block island and white cabinets"),
    image("main", "04-photo-04.jpg", "Blue farmhouse seen from the road among spring trees"),
    image("main", "05-photo-05.jpg", "Bedroom with a ladder shelf and window"),
    image("main", "06-photo-06.jpg", "Stair landing with white walls and wood floors"),
    image("main", "07-photo-07.jpg", "Back yard with a lawn, flowering shrubs and fence"),
    image("main", "08-photo-08.jpg", "Red cottage with white trim in the garden"),
  ],
};
