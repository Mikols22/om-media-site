import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1601-lawrence-rd-lawrenceville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1601-lawrence-rd-lawrenceville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1601-lawrence-rd-lawrenceville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1601-lawrence-rd-lawrenceville",
  title: "1601 Lawrence Rd, Lawrenceville",
  description:
    "A Victorian in Lawrenceville with a wraparound porch, a tower, original fireplaces and a red barn in the garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-01-04",
      source: { system: "hdphotohub", siteId: 446862 },
    },
  ],

  address: "1601 Lawrence Rd, Lawrenceville, NJ",
  locality: "Lawrenceville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lisa Candella-Hulbert",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A turn-of-the-century house with a deep wraparound porch, a tower room and a slate roof, original fireplaces and woodwork, and a gambrel-roofed barn out back.",
  ],

  images: [
    image("main", "01-front.jpg", "The Victorian and its wraparound porch"),
    image("main", "02-aerial.jpg", "The house and grounds from above"),
    image("main", "03-tower.jpg", "The tower and slate roof"),
    image("main", "04-barn.jpg", "The barn"),
    image("main", "05-dining.jpg", "The dining room and fireplace"),
    image("main", "06-stair.jpg", "The hall and stair"),
    image("main", "07-parlour.jpg", "The parlour fireplace"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-music-room.jpg", "The music room"),
    image("main", "10-porch.jpg", "The porch"),
  ],
};
