import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-califon-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-califon-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-califon-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-califon-july-2023",
  title: "A Country Colonial with Horse Barn — Califon",
  description:
    "Photography of a grey colonial with a horse barn, riding ring and green countryside views in Califon, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-31",
      source: { system: "hdphotohub", siteId: 1072040 },
    },
  ],

  locality: "Califon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Califon property in July 2023.",
    "The photos show aerial views of the colonial among rolling hills, the grey home on its lawn, a fenced riding ring, a barn with white fencing and a detached two-car garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the property among rolling hills"),
    image("main", "02-photo-02.jpg", "Aerial view of the countryside around the home"),
    image("main", "03-photo-03.jpg", "Grey colonial with a lawn and split-rail fence"),
    image("main", "04-photo-04.jpg", "Front of the grey colonial"),
    image("main", "05-photo-05.jpg", "Fenced riding ring beside the barn"),
    image("main", "06-photo-06.jpg", "Aerial view of the home among trees"),
    image("main", "07-photo-07.jpg", "Barn with white fencing"),
    image("main", "08-photo-08.jpg", "Detached two-car garage"),
  ],
};
