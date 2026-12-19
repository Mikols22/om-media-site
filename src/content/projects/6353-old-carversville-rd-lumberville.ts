import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6353-old-carversville-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6353-old-carversville-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6353-old-carversville-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6353-old-carversville-rd-lumberville",
  title: "6353 Old Carversville Rd, Lumberville",
  description:
    "A craftsman-style house in Lumberville on wooded grounds with a creek — a vaulted great room, a white kitchen and a deck in the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-15",
      source: { system: "hdphotohub", siteId: 293056 },
    },
  ],

  address: "6353 Old Carversville Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A shingled house behind an iron gate, set in woodland running down to a stream. Inside, a vaulted great room and white kitchen wrapped in windows; outside, a big deck, stone paths and the creek at the bottom of the garden.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in its garden"),
    image("main", "02-gate.jpg", "The iron gate and front door"),
    image("main", "03-great-room.jpg", "The great room"),
    image("main", "04-dining.jpg", "The dining table"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-deck.jpg", "The deck in the trees"),
    image("main", "08-study.jpg", "The study and stone fireplace"),
    image("main", "09-creek.jpg", "The creek"),
    image("main", "10-grounds.jpg", "The house above the creek"),
  ],
};
