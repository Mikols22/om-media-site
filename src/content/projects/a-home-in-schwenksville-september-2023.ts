import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-schwenksville-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-schwenksville-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-schwenksville-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-schwenksville-september-2023",
  title: "A Classic Cape Cod Cottage — Schwenksville",
  description:
    "Photography of a classic white Cape Cod cottage with red shutters and dormers in Schwenksville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-13",
      source: { system: "hdphotohub", siteId: 1136934 },
    },
  ],

  locality: "Schwenksville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Schwenksville home in September 2023.",
    "The photos show a white Cape Cod with dormer windows, red and dark shutters, a garden walkway, a bistro patio, a carriage-style garage door and a broad front lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Side of the white home with red shutters and a bistro table"),
    image("main", "02-photo-02.jpg", "Garden walkway beside the home"),
    image("main", "03-photo-03.jpg", "White Cape Cod with dormers and a front lawn"),
    image("main", "04-photo-04.jpg", "White carriage-style garage door with an eagle ornament"),
    image("main", "05-photo-05.jpg", "Cape Cod home with red shutters among trees"),
    image("main", "06-photo-06.jpg", "Front of the cottage with two dormers and a lawn"),
    image("main", "07-photo-07.jpg", "Front entrance and dormers of the home"),
    image("main", "08-photo-08.jpg", "White Cape Cod with dark shutters and a chimney"),
  ],
};
