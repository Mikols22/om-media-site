import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-december-2020";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-december-2020/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-december-2020.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-december-2020",
  title: "A Stone Farmhouse with Horse Pastures — Doylestown",
  description:
    "Photography of a stone farmhouse with exposed stone interiors, outbuildings and fenced horse pastures in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2020",
      date: "2020-12-19",
      source: { system: "hdphotohub", siteId: 190263 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown farmhouse in December 2020.",
    "The photos show the stone exterior in the snow, a room with exposed stone walls and a fireplace, a horse in the paddock and a cottage glowing at dusk.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone farmhouse in the snow"),
    image("main", "02-photo-02.jpg", "Room with exposed stone walls and a fireplace"),
    image("main", "03-photo-03.jpg", "Barn overhang with a holiday wreath"),
    image("main", "04-photo-04.jpg", "Cape-style home with a snowy yard"),
    image("main", "05-photo-05.jpg", "Aerial view of the outbuildings in the snow"),
    image("main", "06-photo-06.jpg", "Horse in a fenced snowy pasture"),
    image("main", "07-photo-07.jpg", "Garden with a small shed at sunset"),
    image("main", "08-photo-08.jpg", "Cottage with glowing windows at dusk"),
  ],
};
