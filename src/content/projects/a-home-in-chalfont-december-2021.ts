import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-december-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-december-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-december-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-december-2021",
  title: "A Welcoming Townhome — Chalfont",
  description:
    "Photography of a townhome in Chalfont, PA, with a fireplace living room, a sage-green dining nook and a backyard deck, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-16",
      source: { system: "hdphotohub", siteId: 435664 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont townhome in December 2021. The photos show a row of townhomes with blue shutters, a bright living room with a white fireplace and grey sectional, and a cozy dining nook painted soft sage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of townhomes with blue shutters and a parking area"),
    image("main", "02-photo-02.jpg", "Aerial view of the townhomes and backyard decks"),
    image("main", "03-photo-03.jpg", "Townhome front with blue shutters and evergreens"),
    image("main", "04-photo-04.jpg", "Living room with a grey sectional and a white closet"),
    image("main", "05-photo-05.jpg", "Living room with a white fireplace, mounted TV and grey sectional"),
    image("main", "06-photo-06.jpg", "Dining nook with sage walls and a round table"),
    image("main", "07-photo-07.jpg", "Hallway with blue walls leading to the front door"),
    image("main", "08-photo-08.jpg", "Bedroom with a wood desk hutch and a window"),
  ],
};
