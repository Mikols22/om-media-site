import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7251-beech-rd-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7251-beech-rd-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7251-beech-rd-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7251-beech-rd-ambler",
  title: "7251 Beech Rd, Ambler",
  description:
    "A stone-and-shingle house in Ambler on a wooded lot with a creek — a white kitchen with a red range, a screened porch and a fire pit in the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-12-14",
      source: { system: "hdphotohub", siteId: 188859 },
    },
  ],

  address: "7251 Beech Rd, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big family house on a wooded lot with a stream and footbridges at the bottom of the garden. A white kitchen with a red range, a breakfast room with a stone wall, a screened porch with a stone fireplace, and a fire pit in the woods.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its drive"),
    image("main", "02-porch.jpg", "The screened porch"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-breakfast.jpg", "The breakfast room and stone wall"),
    image("main", "05-family-room.jpg", "The family room"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-window-seat.jpg", "The window seat"),
    image("main", "08-fire-pit.jpg", "The fire pit"),
    image("main", "09-creek.jpg", "The house above the creek"),
  ],
};
