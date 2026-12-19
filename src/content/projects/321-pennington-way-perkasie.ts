import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/321-pennington-way-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/321-pennington-way-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/321-pennington-way-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "321-pennington-way-perkasie",
  title: "321 Pennington Way, Perkasie",
  description:
    "A colonial in Perkasie with a stone front porch, a white kitchen, a family room with a fireplace, and farmland beyond the back garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-16",
      source: { system: "hdphotohub", siteId: 743531 },
    },
  ],

  address: "321 Pennington Way, Perkasie, PA",
  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house in a newer neighbourhood on the edge of the countryside: a stone-faced porch, a white kitchen with a big island, a family room with a gas fireplace, and fields beyond the back patio.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its porch"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen and island"),
    image("main", "06-family-room.jpg", "The family room and fireplace"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-patio.jpg", "The patio"),
    image("main", "09-aerial.jpg", "The neighbourhood and farmland from the air"),
    image("main", "10-backyard.jpg", "The back garden from the air"),
  ],
};
