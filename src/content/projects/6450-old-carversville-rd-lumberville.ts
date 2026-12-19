import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6450-old-carversville-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6450-old-carversville-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6450-old-carversville-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6450-old-carversville-rd-lumberville",
  title: "6450 Old Carversville Rd, Lumberville",
  description:
    "A new house in Lumberville with a curving stair, a navy library, a great room under a gallery and a long white oak kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-07",
      source: { system: "hdphotohub", siteId: 2186464 },
    },
  ],

  address: "6450 Old Carversville Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Madaus",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A new house finished with real confidence: a curving black-railed stair, a navy library with a bar, a great room with a gallery above, and a white oak kitchen with an island long enough to seat eight. The owners appear in the opening frames of the original set; this selection keeps to the house.",
  ],

  images: [
    image("main", "01-stair.jpg", "The curving stair"),
    image("main", "02-living-room.jpg", "The living room in pale blue"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-library.jpg", "The library in navy"),
    image("main", "05-great-room.jpg", "The great room under its gallery"),
    image("main", "06-kitchen.jpg", "The kitchen and its long island"),
    image("main", "07-breakfast.jpg", "The breakfast table"),
    image("main", "08-den.jpg", "The den in navy"),
    image("main", "09-landing.jpg", "The upstairs landing"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
  ],
};
