import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1107-bertha-s-wy-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1107-bertha-s-wy-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1107-bertha-s-wy-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1107-bertha-s-wy-perkasie",
  title: "1107 Bertha's Wy, Perkasie",
  description:
    "Real estate photography of 1107 Bertha's Wy, a family home with a white kitchen and countryside views in Perkasie, PA, listed by Caitlin Deppeler and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-23",
      source: { system: "hdphotohub", siteId: 1089302 },
    },
  ],

  address: "1107 Bertha's Wy, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1107 Bertha's Wy in August 2023.",
    "The photos show aerial views over the neighbourhood and rolling farmland, a family room with a gallery wall, a white kitchen with pendant lights, a nursery, a bathroom with a corner tub and plants.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the neighbourhood and surrounding farmland"),
    image("main", "02-photo-02.jpg", "Family room with a gallery wall and leather sofa"),
    image("main", "03-photo-03.jpg", "White kitchen with pendant lights and an island"),
    image("main", "04-photo-04.jpg", "Breakfast area with a chandelier and sliding doors"),
    image("main", "05-photo-05.jpg", "Nursery with a dark crib and window"),
    image("main", "06-photo-06.jpg", "Bathroom with a corner tub and plants"),
    image("main", "07-photo-07.jpg", "Aerial view of the community and green fields"),
    image("main", "08-photo-08.jpg", "Family room with framed photos and a staircase"),
  ],
};
