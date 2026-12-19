import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bayfront-house-avalon-outside-interiors-gold";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bayfront-house-avalon-outside-interiors-gold/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bayfront-house-avalon-outside-interiors-gold.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bayfront-house-avalon-outside-interiors-gold",
  title: "A Bayfront House in Grey & Gold — Avalon",
  description:
    "Interiors by Outside Interiors in a bayfront house in Avalon — grey, white and brushed gold, a glass stair, and every room facing the water.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2022-03-30",
      source: { system: "hdphotohub", siteId: 487997 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Detail photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "A cool, quiet scheme of greys and whites lifted by brushed gold — starburst pendants, brass fittings, a gilded stair rail. The great room is vaulted and open to the bay, and it is shot down its length to show kitchen, dining and living as one space.",
    "The stair, in glass and oak, is photographed from above and below; the bunk room, with its built-in ladder, is the frame families ask about.",
  ],

  images: [
    image("main", "01-great-room.jpg", "The great room under its vaulted ceiling"),
    image("main", "02-kitchen.jpg", "The kitchen and island"),
    image("main", "03-dining.jpg", "The dining table and the kitchen"),
    image("main", "04-family-room.jpg", "A family room facing the bay"),
    image("main", "05-stair.jpg", "The glass and oak stair"),
    image("main", "06-stair-from-above.jpg", "Looking down the stair"),
    image("main", "07-pendant.jpg", "A gold starburst pendant"),
    image("main", "08-bedroom.jpg", "A bedroom with a view of the lagoon"),
    image("main", "09-bunk-room.jpg", "A bunk room with built-in beds"),
    image("main", "10-bath.jpg", "A long double vanity"),
  ],
};
