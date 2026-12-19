import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-remodel-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-remodel-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-remodel-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-remodel-hatfield",
  title: "A Beautifully Remodelled Kitchen — Hatfield",
  description:
    "A kitchen in Hatfield built by Village Handcrafted Cabinetry and designed by Beth Farquharson — warm wood, charcoal uppers and green-grey marble.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-09-24",
      source: { system: "hdphotohub", siteId: 2558968 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["commercial", "interior-design"],
  services: ["Interior photography", "Detail photography", "Product photography"],

  credits: [
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
    {
      name: "Beth Farquharson Design",
      role: "Interior Designer",
    },
  ],

  intro: [
    "A cabinetmaker and a designer share this set, so it moves between the room and the box. The wide frames show the whole kitchen opening to the dining room; the close ones open the drawers, because the knife block, the spice insert and the way a drawer box is built are what a cabinet client is paying for.",
    "The wood is a warm, reddish species against charcoal upper cabinets and a heavily veined marble, so the colour is held carefully — too warm and the cabinets turn orange, too cool and the marble goes grey and flat.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "The kitchen and island opening to the dining room"),
    image("main", "02-kitchen-sink.jpg", "The sink run under charcoal upper cabinets"),
    image("main", "03-range-wall.jpg", "The range wall in marble and charcoal"),
    image("main", "04-ovens.jpg", "Wall ovens set into wood cabinetry"),
    image("main", "05-marble-edge.jpg", "The marble counter edge over the cabinet"),
    image("main", "06-knife-drawer.jpg", "An open drawer with a knife block insert"),
    image("main", "07-spice-drawer.jpg", "A spice drawer pulled open"),
    image("main", "08-styled-counter.jpg", "A cutting board with bread and tomatoes on the marble"),
    image("main", "09-credenza.jpg", "A low credenza under a framed drawing"),
    image("main", "10-laundry.jpg", "The laundry room in teal cabinetry"),
  ],
};
