import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4167-miladies-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4167-miladies-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4167-miladies-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4167-miladies-ln-doylestown",
  title: "4167 Miladies Ln, Doylestown",
  description:
    "A colonial in Doylestown with a two-storey family room and stone fireplace, a white kitchen and a stone patio garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-19",
      source: { system: "hdphotohub", siteId: 743605 },
    },
  ],

  address: "4167 Miladies Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A comfortable family house: a family room that rises two storeys to a stone fireplace and arched windows, a bright white kitchen, and a stone patio with planters in the back garden.",
  ],

  images: [
    image("main", "01-front.jpg", "The house from the street"),
    image("main", "02-patio.jpg", "The patio garden"),
    image("main", "03-great-room.jpg", "The two-storey family room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-living-room.jpg", "The living room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-office.jpg", "The office"),
    image("main", "09-rear.jpg", "The back of the house"),
    image("main", "10-aerial.jpg", "The street from the air"),
  ],
};
