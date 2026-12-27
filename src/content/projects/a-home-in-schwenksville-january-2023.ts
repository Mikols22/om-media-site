import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-schwenksville-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-schwenksville-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-schwenksville-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-schwenksville-january-2023",
  title: "A Farmhouse with a Timber Barn — Schwenksville",
  description:
    "Real estate photography of a colonial farmhouse with a restored timber barn and wine room in Schwenksville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-20",
      source: { system: "hdphotohub", siteId: 835670 },
    },
  ],

  locality: "Schwenksville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Schwenksville, PA property in January 2023.",
    "The photos show a colonial house on open lawn, rustic exposed-beam interiors with wine barrels, and a large wood-clad barn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial farmhouse set on a broad front lawn"),
    image("main", "02-photo-02.jpg", "Mudroom with a blue sink, white cabinets and black hooks"),
    image("main", "03-photo-03.jpg", "Room with built-in wooden shelving and a framed painting"),
    image("main", "04-photo-04.jpg", "Rustic room with exposed beams, wood floors and wine barrels"),
    image("main", "05-photo-05.jpg", "Open barn doors revealing a wood-lined interior"),
    image("main", "06-photo-06.jpg", "Barn interior clad in warm natural wood boards"),
    image("main", "07-photo-07.jpg", "Red outbuilding beside a large bare tree"),
    image("main", "08-photo-08.jpg", "Aerial view of the house, barn and surrounding neighborhood"),
  ],
};
