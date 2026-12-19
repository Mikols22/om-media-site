import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/38-sheepfield-farms-dr-harding-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/38-sheepfield-farms-dr-harding-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/38-sheepfield-farms-dr-harding-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "38-sheepfield-farms-dr-harding-township",
  title: "38 Sheepfield farms dr, Harding Township",
  description:
    "A one-of-a-kind 1980s contemporary in Harding Township — soaring glass, a domed skylight, rooms in bold colour, a theatre and a tennis court in the woods.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-06-30",
      source: { system: "hdphotohub", siteId: 641900 },
    },
  ],

  address: "38 Sheepfield farms dr, Harding Township, NJ",
  locality: "Harding Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lorraine Hunt Kopacz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house that is unapologetically itself: a soaring glass entry, a kitchen under a domed skylight, living rooms in turquoise and saffron with sculptural furniture, a home theatre, and a tennis court on wooded grounds.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its motor court"),
    image("main", "02-aerial.jpg", "The estate from the air"),
    image("main", "03-entrance.jpg", "The glass entrance"),
    image("main", "04-rear.jpg", "The rear of the house"),
    image("main", "05-tennis.jpg", "The tennis court"),
    image("main", "06-kitchen.jpg", "The kitchen and its windows"),
    image("main", "07-skylight.jpg", "The domed skylight"),
    image("main", "08-living-room.jpg", "The living room in turquoise"),
    image("main", "09-great-room.jpg", "The great room"),
    image("main", "10-theater.jpg", "The home theatre"),
  ],
};
