import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1325-summerhill-ln-gladwyne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1325-summerhill-ln-gladwyne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1325-summerhill-ln-gladwyne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1325-summerhill-ln-gladwyne",
  title: "1325 Summerhill Ln, Gladwyne",
  description:
    "A stone house in Gladwyne with a panelled library, a vaulted great room, a lower-level bar and billiards room, and a pergola with an outdoor fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-24",
      source: { system: "hdphotohub", siteId: 2318939 },
    },
  ],

  address: "1325 Summerhill Ln, Gladwyne, PA",
  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big family house in a classic Main Line style: fieldstone and white trim outside, and inside a vaulted great room, a mahogany-panelled library, a kitchen with a big island, and a lower level for entertaining. The garden has a pergola with a stone fireplace.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its drive"),
    image("main", "02-entrance.jpg", "The front entrance"),
    image("main", "03-stair.jpg", "The stair"),
    image("main", "04-great-room.jpg", "The vaulted great room"),
    image("main", "05-kitchen.jpg", "The kitchen and island"),
    image("main", "06-library.jpg", "The panelled library"),
    image("main", "07-lower-level.jpg", "The lower-level bar and billiards"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-pergola.jpg", "The pergola and outdoor fireplace"),
    image("main", "10-lawn.jpg", "The lawn"),
  ],
};
