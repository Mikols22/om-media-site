import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-april-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-april-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-april-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-april-2022",
  title: "An Art-Filled Contemporary Home — Doylestown",
  description:
    "Photography of an art-filled contemporary home with a farmhouse dining room, stone fireplace and sculptural stone sink in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-15",
      source: { system: "hdphotohub", siteId: 530359 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in April 2022.",
    "The photos show a long farmhouse dining table, a living room with a stone fireplace and built-in cabinetry, a modern kitchen with a sculptural chandelier and a stone vessel sink.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with a long wood table and white kitchen beyond"),
    image("main", "02-photo-02.jpg", "Front entry with a bay window and stone garden walkway"),
    image("main", "03-photo-03.jpg", "Living room with a stone fireplace, wood cabinetry and soft seating"),
    image("main", "04-photo-04.jpg", "Modern kitchen with a sculptural chandelier and framed painting"),
    image("main", "05-photo-05.jpg", "Polished stone vessel sink with a wall-mounted faucet"),
    image("main", "06-photo-06.jpg", "Sitting room with a brick fireplace and striped armchair"),
    image("main", "07-photo-07.jpg", "Tall wood-framed mirror on a white wall"),
    image("main", "08-photo-08.jpg", "Sitting area with a grey sofa by tall windows"),
  ],
};
