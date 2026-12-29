import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/37-gordon-way-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/37-gordon-way-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/37-gordon-way-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "37-gordon-way-princeton",
  title: "37 Gordon Way, Princeton",
  description:
    "Real estate photography of 37 Gordon Way, a townhome with a fireplace living room, maple kitchen and backyard patio in Princeton, NJ, listed by Yael Zakut. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-11",
      source: { system: "hdphotohub", siteId: 500530 },
    },
  ],

  address: "37 Gordon Way, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 37 Gordon Way in March 2022.",
    "The photos show an open living and dining room with a fireplace, a maple kitchen, a sitting room with a piano, bright bedrooms with built-ins and the rear of the home facing a green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome row with landscaped front walkway and mature tree"),
    image("main", "02-photo-02.jpg", "Living and dining room with a fireplace and wood floors"),
    image("main", "03-photo-03.jpg", "Kitchen with maple cabinets and white appliances"),
    image("main", "04-photo-04.jpg", "Sitting room with a piano and plaid sofa"),
    image("main", "05-photo-05.jpg", "Bedroom with white bedding and a closet"),
    image("main", "06-photo-06.jpg", "Room with built-in wood shelving"),
    image("main", "07-photo-07.jpg", "Unfinished basement with storage shelving"),
    image("main", "08-photo-08.jpg", "Rear of the townhome with large windows and a patio"),
  ],
};
