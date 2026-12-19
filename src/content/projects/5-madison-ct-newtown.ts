import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-madison-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-madison-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-madison-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-madison-ct-newtown",
  title: "5 Madison Ct, Newtown",
  description:
    "A brick-front colonial in Newtown with a two-storey foyer, a big kitchen and family room, and a deck and fire pit over a deep fenced yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-15",
      source: { system: "hdphotohub", siteId: 290238 },
    },
  ],

  address: "5 Madison Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house in a newer neighbourhood: a two-storey foyer, a long kitchen with a granite island open to the breakfast room and family room, and outdoors a wide deck, a fire pit and a fenced yard.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick-front colonial"),
    image("main", "02-aerial.jpg", "The house, deck and yard from the air"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-breakfast.jpg", "The breakfast area"),
    image("main", "07-family-room.jpg", "The family room and fireplace"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-deck.jpg", "The deck"),
    image("main", "10-fire-pit.jpg", "The fire pit"),
  ],
};
