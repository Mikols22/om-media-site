import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1904-woodland-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1904-woodland-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1904-woodland-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1904-woodland-dr-yardley",
  title: "1904 woodland dr, Yardley",
  description:
    "A split-level in Yardley on a big, shady lot — an updated kitchen, a family room with a stone fireplace, and a patio under old trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-13",
      source: { system: "hdphotohub", siteId: 2298181 },
    },
  ],

  address: "1904 woodland dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Charlie Rushing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A well-kept family house on a generous lot: an updated white kitchen, bright bedrooms, a family room around a stone fireplace, and a big back yard with a patio under mature trees.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its lawn"),
    image("main", "02-entrance.jpg", "The red front door"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-family-room.jpg", "The family room and stone fireplace"),
    image("main", "08-patio.jpg", "The patio"),
    image("main", "09-yard.jpg", "The big back yard"),
  ],
};
