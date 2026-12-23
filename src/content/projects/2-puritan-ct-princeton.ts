import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-puritan-ct-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-puritan-ct-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-puritan-ct-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-puritan-ct-princeton",
  title: "2 Puritan Ct, Princeton",
  description:
    "Real estate photography of 2 Puritan Ct, a light-filled modern home with a stone patio on a wooded lot in Princeton, NJ, listed by Yael Zakut and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-12",
      source: { system: "hdphotohub", siteId: 1405546 },
    },
  ],

  address: "2 Puritan Ct, Princeton, NJ",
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
    "OM Media photographed 2 Puritan Ct in April 2024.",
    "The photos show a home set among woods, airy rooms with wide windows, two fireplaces, a stylish bar nook, a refreshed bath and a stone patio with a covered pavilion.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home on a wooded lot"),
    image("main", "02-photo-02.jpg", "Bright room with a wall of windows and wood floors"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and built-in shelves"),
    image("main", "04-photo-04.jpg", "Room with sage walls and a white fireplace"),
    image("main", "05-photo-05.jpg", "Bar nook with open shelving and a brass faucet"),
    image("main", "06-photo-06.jpg", "Bathroom with a double vanity and mirrors"),
    image("main", "07-photo-07.jpg", "Rear of the home with a stone patio and covered pavilion"),
    image("main", "08-photo-08.jpg", "White home with patio seating and a lawn"),
  ],
};
