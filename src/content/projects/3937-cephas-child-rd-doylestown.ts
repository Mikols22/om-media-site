import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3937-cephas-child-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3937-cephas-child-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3937-cephas-child-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3937-cephas-child-rd-doylestown",
  title: "3937 Cephas Child Rd, Doylestown",
  description:
    "A townhouse in a Doylestown community with a big kitchen, a finished lower level and a view over the pond.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-03-22",
      source: { system: "hdphotohub", siteId: 1341864 },
    },
  ],

  address: "3937 Cephas Child Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Neal Cohen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A roomy townhouse in a walkable community: a big kitchen, a formal dining room, a finished lower level, and a view across the pond from the back, which the aerials show off.",
  ],

  images: [
    image("main", "01-front.jpg", "The townhouse row"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-lower-level.jpg", "The finished lower level"),
    image("main", "07-pond.jpg", "The view across the pond"),
    image("main", "08-aerial.jpg", "The neighbourhood from the air"),
  ],
};
