import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/73-loretta-cir-richboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/73-loretta-cir-richboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/73-loretta-cir-richboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "73-loretta-cir-richboro",
  title: "73 Loretta Cir, Richboro",
  description:
    "Real estate photography of 73 Loretta Cir, a colonial with a game room and pool on a large lawn in Richboro, PA, listed by Dave Marcolla and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-18",
      source: { system: "hdphotohub", siteId: 769201 },
    },
  ],

  address: "73 Loretta Cir, Richboro, PA",
  locality: "Richboro, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 73 Loretta Cir in October 2022.",
    "The photos show a colonial on a green lawn, warm hardwood living spaces, a walk-in closet, a game room with a ping-pong table and a twilight view of the pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a green lawn"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a fireplace"),
    image("main", "03-photo-03.jpg", "Family room open to the kitchen"),
    image("main", "04-photo-04.jpg", "Bedroom with a wall-mounted TV"),
    image("main", "05-photo-05.jpg", "Walk-in closet filled with clothing"),
    image("main", "06-photo-06.jpg", "Game room with a ping-pong table"),
    image("main", "07-photo-07.jpg", "Backyard lawn with autumn trees"),
    image("main", "08-photo-08.jpg", "Twilight view of the pool and patio"),
  ],
};
