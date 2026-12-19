import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6531-fleecy-dale-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6531-fleecy-dale-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6531-fleecy-dale-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6531-fleecy-dale-rd-lumberville",
  title: "6531 Fleecy Dale Rd, Lumberville",
  description:
    "A shingle house in the woods at Lumberville — a beamed kitchen, a screened porch, and terraced gardens all around.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-16",
      source: { system: "hdphotohub", siteId: 2304046 },
    },
  ],

  address: "6531 Fleecy Dale Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The gardens make this house: terraced beds, stone paths and mature planting wrapping the whole hillside, all shot in early summer when they were full. Inside, a beamed kitchen, a wide-board living room and a screened porch look out over them.",
  ],

  images: [
    image("main", "01-front.jpg", "The house on its hillside"),
    image("main", "02-garden.jpg", "The garden path"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen under timber beams"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-porch.jpg", "The screened porch"),
    image("main", "08-garden-view.jpg", "The terraced gardens"),
    image("main", "09-side.jpg", "The side of the house and stone path"),
    image("main", "10-plantings.jpg", "The planting around the house"),
  ],
};
