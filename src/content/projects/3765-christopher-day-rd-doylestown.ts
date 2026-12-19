import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3765-christopher-day-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3765-christopher-day-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3765-christopher-day-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3765-christopher-day-rd-doylestown",
  title: "3765 Christopher Day Rd, Doylestown",
  description:
    "A newer house in Doylestown with a front porch, an open kitchen and family room, and a finished lower level with a billiards area.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-01-05",
      source: { system: "hdphotohub", siteId: 2727731 },
    },
  ],

  address: "3765 Christopher Day Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house in a newer neighbourhood, shot simply: the porch, the open plan where the kitchen meets the family room, the bedrooms, and the finished lower level that adds a whole extra floor of living space.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its front porch"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-music-room.jpg", "A room with a grand piano"),
    image("main", "04-family-room.jpg", "The family room and fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen and island"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-lower-level.jpg", "The finished lower level and billiards"),
  ],
};
