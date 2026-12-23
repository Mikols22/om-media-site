import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-telford-february-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-telford-february-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-telford-february-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-telford-february-2024",
  title: "Snowy Aerial Views — Telford",
  description:
    "Winter aerial photography over Telford, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-15",
      source: { system: "hdphotohub", siteId: 1318453 },
    },
  ],

  locality: "Telford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed these aerial views over Telford in February 2024.",
    "The drone photos show snow-covered rooftops, roads and business parks spreading across the area under soft winter light.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Snowy aerial view over Telford"),
    image("main", "02-photo-02.jpg", "Aerial view of snow-covered streets and buildings"),
    image("main", "03-photo-03.jpg", "Aerial view of business buildings in the snow"),
    image("main", "04-photo-04.jpg", "Wide winter aerial over the town"),
    image("main", "05-photo-05.jpg", "Aerial view of roads and rooftops in the snow"),
    image("main", "06-photo-06.jpg", "Aerial view of commercial buildings in winter"),
    image("main", "07-photo-07.jpg", "Aerial view of buildings and a snowy lot"),
    image("main", "08-photo-08.jpg", "Wide aerial view of Telford in winter"),
  ],
};
