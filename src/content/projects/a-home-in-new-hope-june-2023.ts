import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-june-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-june-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-june-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-june-2023",
  title: "A Fresh Townhome with a Fireside Living Room — New Hope",
  description:
    "Photography of a freshly painted townhome with a fireplace, granite kitchen and private deck in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-19",
      source: { system: "hdphotohub", siteId: 1017669 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in June 2023.",
    "The photos show a white-sided townhome among tidy shrubs, a living room with hardwood floors and a crackling fireplace, a white kitchen with granite counters and bright, neutral bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White-sided townhome with landscaped shrubs"),
    image("main", "02-photo-02.jpg", "Private deck with privacy fence"),
    image("main", "03-photo-03.jpg", "Living room with hardwood floors and windows"),
    image("main", "04-photo-04.jpg", "Fireplace with white mantel and glowing fire"),
    image("main", "05-photo-05.jpg", "White kitchen with granite counters"),
    image("main", "06-photo-06.jpg", "Bedroom with neutral carpet and window"),
    image("main", "07-photo-07.jpg", "Bright bedroom with two windows"),
    image("main", "08-photo-08.jpg", "Hallway with doors and closet"),
  ],
};
