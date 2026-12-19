import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4099-curly-hill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4099-curly-hill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4099-curly-hill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4099-curly-hill-rd-doylestown",
  title: "4099 Curly Hill Rd, Doylestown",
  description:
    "A farmhouse and red barn on 22 acres outside Doylestown, with beamed rooms, a walk-in fireplace and open farmland on every side.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-08-20",
      source: { system: "hdphotohub", siteId: 1668059 },
    },
  ],

  address: "4099 Curly Hill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "This is a land listing at heart: twenty-two acres of rolling fields with a farmhouse and a red bank barn, best seen from the air. Inside, the old house has beamed ceilings and a walk-in fireplace, and is ready for someone to bring it back.",
  ],

  images: [
    image("main", "01-farm.jpg", "The farmhouse and barn"),
    image("main", "02-aerial.jpg", "The farm and its fields from the air"),
    image("main", "03-acreage.jpg", "The 22 acres from above"),
    image("main", "04-barn.jpg", "The red barn"),
    image("main", "05-house.jpg", "The house in the fields"),
    image("main", "06-fields.jpg", "The fields and the hills"),
    image("main", "07-great-room.jpg", "The great room under timber beams"),
    image("main", "08-fireplace.jpg", "The stone fireplace"),
    image("main", "09-beams.jpg", "The beamed main room"),
    image("main", "10-view.jpg", "The view across the farmland"),
  ],
};
