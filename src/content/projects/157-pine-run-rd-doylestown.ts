import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/157-pine-run-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/157-pine-run-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/157-pine-run-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "157-pine-run-rd-doylestown",
  title: "157 Pine Run Rd, Doylestown",
  description:
    "A white cottage on open land outside Doylestown — a vaulted great room with a wood stove, skylights over the kitchen, and fields out the back door.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-11-07",
      source: { system: "hdphotohub", siteId: 2644698 },
    },
  ],

  address: "157 Pine Run Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorraine Eastman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A small house with a lot of light: the great room is vaulted with skylights and a wood stove, the kitchen runs under more skylights, and the back deck opens straight onto a field. Shot simply to show it for what it is — a cottage in the country.",
  ],

  images: [
    image("main", "01-front.jpg", "The cottage and its porch"),
    image("main", "02-great-room.jpg", "The vaulted great room and piano"),
    image("main", "03-wood-stove.jpg", "The wood stove and barn doors"),
    image("main", "04-kitchen.jpg", "The kitchen under skylights"),
    image("main", "05-bath.jpg", "A tiled bath"),
    image("main", "06-bedroom.jpg", "A bedroom with sliding doors to the fields"),
    image("main", "07-deck.jpg", "The deck over the field"),
    image("main", "08-rear.jpg", "The cottage from the field"),
  ],
};
