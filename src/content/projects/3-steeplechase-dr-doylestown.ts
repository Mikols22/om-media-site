import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-steeplechase-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-steeplechase-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-steeplechase-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-steeplechase-dr-doylestown",
  title: "3 Steeplechase Dr, Doylestown",
  description:
    "A stucco and stone house in Doylestown with a two-storey family room and a private back garden with a pool and decking.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-26",
      source: { system: "hdphotohub", siteId: 2476207 },
    },
  ],

  address: "3 Steeplechase Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The back garden is a small resort — a rectangular pool, layered decks and planting all round — and it gets several frames. Inside, the two-storey family room with its brick fireplace is the house's main room.",
  ],

  images: [
    image("main", "01-front.jpg", "The stucco and stone house"),
    image("main", "02-entrance.jpg", "The front entrance"),
    image("main", "03-family-room.jpg", "The two-storey family room"),
    image("main", "04-breakfast.jpg", "The breakfast room"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-pool.jpg", "The pool and deck"),
    image("main", "10-garden.jpg", "The garden and shed"),
  ],
};
