import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-september-2023",
  title: "A Garden Estate with a Natural Pool — Doylestown",
  description:
    "Photography of a white country home with a natural-style pool, an open living room and a fireplace bedroom in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-19",
      source: { system: "hdphotohub", siteId: 1143362 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in September 2023.",
    "The photos show aerial views of the white home among trees, a natural-style pool with stone edging, a living area with a dark red door and round table, a kitchen with open shelving, a white-tiled bath and a bedroom with a fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of a white home surrounded by trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the home and lawn at golden hour"),
    image("main", "03-photo-03.jpg", "Natural-style pool with stone edging beside the home"),
    image("main", "04-photo-04.jpg", "Living area with a round table, flowers and a red door"),
    image("main", "05-photo-05.jpg", "Kitchen with open shelving and a staircase"),
    image("main", "06-photo-06.jpg", "White-tiled shower"),
    image("main", "07-photo-07.jpg", "Bedroom with a fireplace and a painted tree mural"),
    image("main", "08-photo-08.jpg", "Bathroom with a white tub"),
  ],
};
