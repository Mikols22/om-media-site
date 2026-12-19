import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/17-ruthies-wy-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/17-ruthies-wy-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/17-ruthies-wy-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "17-ruthies-wy-chalfont",
  title: "17 Ruthies Wy, Chalfont",
  description:
    "A newer colonial in Chalfont with a family room fireplace, a white kitchen, a finished lower level and a deck over a fenced yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-10-12",
      source: { system: "hdphotohub", siteId: 1173862 },
    },
  ],

  address: "17 Ruthies Wy, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newer house in a new neighbourhood, opened with sunset aerials that show the community and the hills beyond. Inside: a bright family room with a fireplace, a white kitchen, a finished lower level and a deck over a fenced yard.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at sunset from the air"),
    image("main", "02-family-room.jpg", "The family room and fireplace"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-lower-level.jpg", "The finished lower level"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-deck.jpg", "The deck"),
    image("main", "09-front.jpg", "The front of the house"),
    image("main", "10-aerial.jpg", "The neighbourhood from the air"),
  ],
};
