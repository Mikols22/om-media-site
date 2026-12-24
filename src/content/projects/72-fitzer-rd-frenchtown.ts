import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/72-fitzer-rd-frenchtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/72-fitzer-rd-frenchtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/72-fitzer-rd-frenchtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "72-fitzer-rd-frenchtown",
  title: "72 Fitzer Rd, Frenchtown",
  description:
    "Real estate photography of 72 Fitzer Rd, a white farmhouse with a red barn and pasture in Frenchtown, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-16",
      source: { system: "hdphotohub", siteId: 1093621 },
    },
  ],

  address: "72 Fitzer Rd, Frenchtown, NJ",
  locality: "Frenchtown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 72 Fitzer Rd in August 2023.",
    "The photos show a white farmhouse among trees, rooms with warm wood floors and floral wallpaper, a vintage kitchen, a fenced pasture, a red outhouse and an aerial view of the red barn and fields.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse among trees"),
    image("main", "02-photo-02.jpg", "Room with wood floors and a red door"),
    image("main", "03-photo-03.jpg", "Vintage kitchen seen through a doorway"),
    image("main", "04-photo-04.jpg", "Bedroom with floral wallpaper and a wooden bed"),
    image("main", "05-photo-05.jpg", "Fenced pasture with a red shed"),
    image("main", "06-photo-06.jpg", "Small red outbuilding on a mowed path"),
    image("main", "07-photo-07.jpg", "Aerial view of the red barn and green fields"),
    image("main", "08-photo-08.jpg", "Side of the farmhouse and lawn"),
  ],
};
