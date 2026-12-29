import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-march-2022-4";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-march-2022-4/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-march-2022-4.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-march-2022-4",
  title: "A Modern Farmhouse with a Deck — Chalfont",
  description:
    "Photography of a white modern farmhouse with a two-story living room, white island kitchen, whimsical mural bedroom and a deck in Chalfont, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-16",
      source: { system: "hdphotohub", siteId: 501043 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont farmhouse in March 2022.",
    "The photos show a crisp white exterior with black accents, a two-story great room with a fireplace, a kitchen with black pendants over a white island, a pink mural bedroom and a deck overlooking the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White modern farmhouse with a gabled roof and green lawn"),
    image("main", "02-photo-02.jpg", "Side view of the farmhouse and long driveway"),
    image("main", "03-photo-03.jpg", "Two-story living room with a fireplace and tall windows"),
    image("main", "04-photo-04.jpg", "White kitchen with a large island and black pendant lights"),
    image("main", "05-photo-05.jpg", "Powder room with a pedestal sink and floating shelves"),
    image("main", "06-photo-06.jpg", "Bedroom with a pink and purple mural wall"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and glass shower"),
    image("main", "08-photo-08.jpg", "Rear deck with a grill overlooking the yard"),
  ],
};
