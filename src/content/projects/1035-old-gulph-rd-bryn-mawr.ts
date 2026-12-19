import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1035-old-gulph-rd-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1035-old-gulph-rd-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1035-old-gulph-rd-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1035-old-gulph-rd-bryn-mawr",
  title: "1035 Old Gulph Rd, Bryn Mawr",
  description:
    "A renovated colonial in Bryn Mawr — a white kitchen with a terracotta floor, a vaulted family room with a stone fireplace, and a lower level in navy with a wine wall.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-04-07",
      source: { system: "hdphotohub", siteId: 2100362 },
    },
  ],

  address: "1035 Old Gulph Rd, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A house redone with confident decorating: white and blue throughout, a family room under timber beams around a stone fireplace, a big white kitchen on terracotta tile, and a lower level painted dark with a wine wall and a games area.",
  ],

  images: [
    image("main", "01-entrance.jpg", "The entrance and its glazed door"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-kitchen-arch.jpg", "The kitchen through an arched opening"),
    image("main", "06-family-room.jpg", "The family room and stone fireplace"),
    image("main", "07-lower-level.jpg", "The lower-level den in navy"),
    image("main", "08-wine-wall.jpg", "The lower level and its wine wall"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
  ],
};
