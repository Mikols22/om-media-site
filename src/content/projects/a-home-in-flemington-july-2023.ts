import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-flemington-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-flemington-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-flemington-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-flemington-july-2023",
  title: "A Fresh Modern Townhome with a Garden Deck — Flemington",
  description:
    "Photography of a refreshed townhome with a bright white interior, finished lower level and wraparound deck in Flemington, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-18",
      source: { system: "hdphotohub", siteId: 1051207 },
    },
  ],

  locality: "Flemington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Flemington home in July 2023.",
    "The photos show a crisp white kitchen and living room with a fireplace, a fully finished lower level, a modern glass shower and a cedar-toned deck looking onto a green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome exterior with garage and front lawn"),
    image("main", "02-photo-02.jpg", "Rear of the home with a cedar-toned deck"),
    image("main", "03-photo-03.jpg", "Dining area with white walls and wood floors"),
    image("main", "04-photo-04.jpg", "Living room with fireplace, ceiling fan and white sofa"),
    image("main", "05-photo-05.jpg", "White kitchen with stainless appliances and slider to the deck"),
    image("main", "06-photo-06.jpg", "Finished lower level with recessed lighting"),
    image("main", "07-photo-07.jpg", "Bathroom with glass shower and white vanity"),
    image("main", "08-photo-08.jpg", "Wraparound deck overlooking a green yard and trees"),
  ],
};
