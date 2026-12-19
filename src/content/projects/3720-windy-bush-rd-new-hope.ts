import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3720-windy-bush-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3720-windy-bush-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3720-windy-bush-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3720-windy-bush-rd-new-hope",
  title: "3720 Windy Bush Rd, New Hope",
  description:
    "A New Hope house full of colour and art — painted rooms in every shade, a bar in lime and red, and a pool in a sculpture garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-04-16",
      source: { system: "hdphotohub", siteId: 1397221 },
    },
  ],

  address: "3720 Windy Bush Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The owners are collectors and every room shows it, painted in bold colour and hung with art. The listing photographs it as it was lived in, because the colour is the character; outside, a pool and sculptures in the garden.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its gardens"),
    image("main", "02-pool.jpg", "The pool and sculpture garden"),
    image("main", "03-great-room.jpg", "The great room"),
    image("main", "04-foyer.jpg", "The foyer and stair"),
    image("main", "05-dining.jpg", "The dining room in colour"),
    image("main", "06-bar.jpg", "The bar in lime and red"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-breakfast.jpg", "The breakfast room in turquoise"),
    image("main", "09-patio.jpg", "The patio and awning"),
    image("main", "10-rear.jpg", "The back of the house and pool"),
  ],
};
