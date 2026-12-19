import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/51-lawrenceville-pennington-rd-pennington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/51-lawrenceville-pennington-rd-pennington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/51-lawrenceville-pennington-rd-pennington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "51-lawrenceville-pennington-rd-pennington",
  title: "51 Lawrenceville-Pennington Rd, Pennington",
  description:
    "A ranch house in Pennington in early spring — a brick fireplace, a vaulted dining room, and a deck over a big back lawn.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-03-17",
      source: { system: "hdphotohub", siteId: 2009629 },
    },
  ],

  address: "51 Lawrenceville-Pennington Rd, Pennington, NJ",
  locality: "Pennington, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ally Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A ranch house lives on its lot and its main room, so the set opens with the house behind its clipped shrubs and finishes in the back garden, where the size of the lawn is the selling point.",
    "Inside it is bright and recently done, so the rooms are shot plainly from the corners: the living room around the fireplace, the vaulted dining room under its iron chandelier, the kitchen with its island, and the bedrooms kept simple.",
  ],

  images: [
    image("main", "01-front.jpg", "The house behind clipped shrubs in early spring"),
    image("main", "02-front-door.jpg", "The front door and stone steps"),
    image("main", "03-living-room.jpg", "Living room around a white brick fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen island and the dining room beyond"),
    image("main", "05-dining.jpg", "Dining room under an iron chandelier"),
    image("main", "06-dining-to-deck.jpg", "The dining room opening to the deck"),
    image("main", "07-bedroom.jpg", "The primary bedroom"),
    image("main", "08-guest-bedroom.jpg", "A guest bedroom"),
    image("main", "09-bath.jpg", "Bathroom with a marble vanity"),
    image("main", "10-deck.jpg", "The deck over the back garden"),
    image("main", "11-rear.jpg", "The back of the house across the lawn"),
  ],
};
