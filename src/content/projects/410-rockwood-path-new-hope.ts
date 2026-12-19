import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/410-rockwood-path-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/410-rockwood-path-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/410-rockwood-path-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "410-rockwood-path-new-hope",
  title: "410 Rockwood Path, New Hope",
  description:
    "A stone-fronted colonial on a wooded lot in New Hope — black-framed windows throughout, a stone fireplace, and a patio under a pergola.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-07-05",
      source: { system: "hdphotohub", siteId: 2347282 },
    },
  ],

  address: "410 Rockwood Path, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Amanda Moeser",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house has been freshened with black-framed windows and white walls, which make the stone fireplace in the family room and the wide oak floors stand out. Outside, a patio and pergola sit in mature planting.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone-fronted house across its lawn"),
    image("main", "02-entrance.jpg", "The front door under its portico"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-living-room.jpg", "The living room and fireplace"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-family-room.jpg", "The family room and stone fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-patio.jpg", "The patio and pergola"),
  ],
};
