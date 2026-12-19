import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4584-summerhill-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4584-summerhill-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4584-summerhill-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4584-summerhill-dr-doylestown",
  title: "4584 Summerhill Dr, Doylestown",
  description:
    "A colonial in Doylestown with an open kitchen and garden room, a family room with a fireplace and a big yard backing onto open space.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-16",
      source: { system: "hdphotohub", siteId: 290226 },
    },
  ],

  address: "4584 Summerhill Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A bright family house: a kitchen with a breakfast table under arched windows, a garden room, a family room with a fireplace, and a paver patio and yard that back onto a tree line.",
  ],

  images: [
    image("main", "01-front.jpg", "The colonial on its street"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-kitchen.jpg", "The kitchen and breakfast table"),
    image("main", "05-sunroom.jpg", "The garden room"),
    image("main", "06-family-room.jpg", "The family room and fireplace"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-patio.jpg", "The patio"),
    image("main", "09-yard.jpg", "The back yard"),
  ],
};
