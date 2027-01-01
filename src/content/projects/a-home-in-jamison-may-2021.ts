import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jamison-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jamison-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jamison-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jamison-may-2021",
  title: "A Stone-Front Townhome with Meadow Views — Jamison",
  description:
    "Photography of a stone-front townhome with an open kitchen, fireplace family room and deck overlooking a green meadow in Jamison, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-03",
      source: { system: "hdphotohub", siteId: 259682 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jamison home in May 2021.",
    "A stone-and-siding facade, a white kitchen open to the living space, a family room with a fireplace and a deck view across open meadow stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-front townhome with a garage and landscaped entry"),
    image("main", "02-photo-02.jpg", "White kitchen open to a dining area"),
    image("main", "03-photo-03.jpg", "Open living space above a white staircase railing"),
    image("main", "04-photo-04.jpg", "Family room with a fireplace and wall-mounted TV"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and white closet doors"),
    image("main", "06-photo-06.jpg", "Vaulted bedroom with a dresser and TV"),
    image("main", "07-photo-07.jpg", "Deck view over a green meadow and treeline"),
    image("main", "08-photo-08.jpg", "Rear of the townhomes with decks and arched windows"),
  ],
};
