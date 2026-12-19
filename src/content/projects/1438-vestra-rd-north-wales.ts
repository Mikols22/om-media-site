import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1438-vestra-rd-north-wales";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1438-vestra-rd-north-wales/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1438-vestra-rd-north-wales.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1438-vestra-rd-north-wales",
  title: "1438 Vestra Rd, North Wales",
  description:
    "A contemporary house in North Wales — a two-storey living room with a stone fireplace, a modern kitchen, and a freeform pool on a wooded lot.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-09",
      source: { system: "hdphotohub", siteId: 2285228 },
    },
  ],

  address: "1438 Vestra Rd, North Wales, PA",
  locality: "North Wales, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Katz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A 1980s contemporary updated with dark cabinetry, wide floors and big windows. The two-storey living room around its stone fireplace is the main room, and outside a covered patio and a freeform pool sit in a big, wooded yard.",
  ],

  images: [
    image("main", "01-front.jpg", "The contemporary house among its plantings"),
    image("main", "02-foyer.jpg", "The foyer and open stair"),
    image("main", "03-living-room.jpg", "The two-storey living room and stone fireplace"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-breakfast.jpg", "The breakfast room"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-covered-patio.jpg", "The covered patio"),
    image("main", "09-pool.jpg", "The pool and lawn"),
    image("main", "10-pool-overhead.jpg", "The pool from directly above"),
  ],
};
