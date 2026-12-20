import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-norristown-october-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-norristown-october-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-norristown-october-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-norristown-october-2025",
  title: "A Modern Brick Townhome — Norristown",
  description:
    "Real estate photography of a modern brick townhome in Norristown, PA, photographed by OM Media in October 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-28",
      source: { system: "hdphotohub", siteId: 2624085 },
    },
  ],

  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Norristown townhome in October 2025.",
    "Bright bedrooms, a cherry-wood kitchen, a navy-accented bath and a balcony over the street make it an easy, low-maintenance home.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhomes along the street"),
    image("main", "02-photo-02.jpg", "Bedroom with a double closet"),
    image("main", "03-photo-03.jpg", "Bright bedroom with two windows"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets and stainless appliances"),
    image("main", "05-photo-05.jpg", "Living area with wood floors"),
    image("main", "06-photo-06.jpg", "Navy accent bath with a pedestal sink"),
    image("main", "07-photo-07.jpg", "Balcony view down the street"),
    image("main", "08-photo-08.jpg", "Rear garages and lane"),
  ],
};
