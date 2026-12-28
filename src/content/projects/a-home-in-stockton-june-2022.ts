import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-june-2022",
  title: "A Wraparound-Porch Farmhouse — Stockton",
  description:
    "Interior, exterior and aerial photography of a farmhouse with a wraparound porch and a timber-beamed studio in Stockton, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-29",
      source: { system: "hdphotohub", siteId: 634005 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton home in June 2022.",
    "The photos show a wood kitchen, a classic bathroom with a soaking tub, a blue farmhouse with a wraparound porch, a beamed studio space and aerial views over the surrounding countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with wood cabinets and a window"),
    image("main", "02-photo-02.jpg", "Laundry area with wood trim"),
    image("main", "03-photo-03.jpg", "Staircase landing with wood railing"),
    image("main", "04-photo-04.jpg", "Bathroom with a soaking tub and skylight"),
    image("main", "05-photo-05.jpg", "Blue farmhouse with a wraparound porch"),
    image("main", "06-photo-06.jpg", "Studio with exposed timber beams and work tables"),
    image("main", "07-photo-07.jpg", "Aerial view of the house among trees"),
    image("main", "08-photo-08.jpg", "Aerial view of rolling farmland"),
  ],
};
