import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/24-weatherfield-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/24-weatherfield-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/24-weatherfield-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "24-weatherfield-dr-newtown",
  title: "24 Weatherfield Dr, Newtown",
  description:
    "Real estate photography of 24 Weatherfield Dr, a large colonial with a white-and-black kitchen, spacious primary suite and home sauna in Newtown, PA, listed by Linda Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-15",
      source: { system: "hdphotohub", siteId: 197491 },
    },
  ],

  address: "24 Weatherfield Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 24 Weatherfield Dr for Linda Danese in January 2021.",
    "The photos show a kitchen with a long island and black-framed windows, a primary bedroom with a sitting area, a nursery and an infrared sauna.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Large colonial home with stone pillars at the driveway"),
    image("main", "02-photo-02.jpg", "Powder room with striped walls and framed art"),
    image("main", "03-photo-03.jpg", "Mudroom with built-in cabinets and a staircase"),
    image("main", "04-photo-04.jpg", "Kitchen with a white island, black stools and black-framed windows"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a four-poster bed and sitting area"),
    image("main", "06-photo-06.jpg", "Nursery with a white crib and soft green walls"),
    image("main", "07-photo-07.jpg", "Infrared sauna beside a checkerboard-floored bath"),
    image("main", "08-photo-08.jpg", "Bedroom with a sloped ceiling and daybed"),
  ],
};
