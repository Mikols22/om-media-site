import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7811-pine-rd-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7811-pine-rd-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7811-pine-rd-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7811-pine-rd-wyndmoor",
  title: "7811 Pine Rd, Wyndmoor",
  description:
    "A stone Tudor in Wyndmoor with a glass conservatory, a gazebo, a checkerboard kitchen and a lush cottage garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-07-19",
      source: { system: "hdphotohub", siteId: 1612647 },
    },
  ],

  address: "7811 Pine Rd, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A storybook house in a storybook garden. The interior is eclectic and personal — a carved stone mantel, a checkerboard kitchen floor, a conservatory full of plants — and the garden, with its gazebo and dining area, is as much a room as any inside.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone Tudor in summer"),
    image("main", "02-gazebo.jpg", "The garden gazebo"),
    image("main", "03-family-room.jpg", "The family room and its carved stone mantel"),
    image("main", "04-kitchen.jpg", "The kitchen on a checkerboard floor"),
    image("main", "05-conservatory.jpg", "The glass conservatory"),
    image("main", "06-garden.jpg", "The garden dining area"),
    image("main", "07-fireplace.jpg", "The living room fireplace"),
    image("main", "08-bedroom.jpg", "A bedroom"),
    image("main", "09-living-room.jpg", "The living room"),
    image("main", "10-aerial.jpg", "The house in its gardens from the air"),
  ],
};
