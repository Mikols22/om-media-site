import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ivyland-may-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ivyland-may-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ivyland-may-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ivyland-may-2024",
  title: "A Bright Modern Townhome — Ivyland",
  description:
    "Real estate photography of a bright modern townhome with a white kitchen and open living spaces in Ivyland, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-28",
      source: { system: "hdphotohub", siteId: 1481150 },
    },
  ],

  locality: "Ivyland, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ivyland townhome in May 2024.",
    "The photos show a townhome row with garages, a light-filled staircase, a white kitchen with a long island and bar seating, a dark-tiled bath, a living room with a fireplace and green open space nearby.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of townhomes with attached garages"),
    image("main", "02-photo-02.jpg", "Staircase with light carpet and white railing"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances and an island"),
    image("main", "04-photo-04.jpg", "Kitchen island with bar seating and pendant lights"),
    image("main", "05-photo-05.jpg", "Bathroom with a soaking tub and dark-tiled shower"),
    image("main", "06-photo-06.jpg", "Staircase leading to a living room with a TV"),
    image("main", "07-photo-07.jpg", "Living room with a fireplace and wall-mounted TV"),
    image("main", "08-photo-08.jpg", "Wide green lawn with a large tree"),
  ],
};
