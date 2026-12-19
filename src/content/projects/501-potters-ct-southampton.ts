import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/501-potters-ct-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/501-potters-ct-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/501-potters-ct-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "501-potters-ct-southampton",
  title: "501 Potters Ct, Southampton",
  description:
    "A renovated carriage house in Southampton — a white kitchen under a timber beam, a primary suite on the main floor, and a loft upstairs.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-11-13",
      source: { system: "hdphotohub", siteId: 2653203 },
    },
  ],

  address: "501 Potters Ct, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jay Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The renovation is what this listing sells: a kitchen opened up under a reclaimed timber beam, barn doors, a primary bath in black and white, and bright neutral rooms throughout.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in autumn"),
    image("main", "02-dining.jpg", "The dining area"),
    image("main", "03-kitchen.jpg", "The kitchen under a timber beam"),
    image("main", "04-kitchen-wide.jpg", "The kitchen and island"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-primary-bath.jpg", "The primary bath"),
    image("main", "07-family-room.jpg", "The family room and stair"),
    image("main", "08-loft.jpg", "The upstairs loft"),
    image("main", "09-deck.jpg", "The deck off the back"),
  ],
};
