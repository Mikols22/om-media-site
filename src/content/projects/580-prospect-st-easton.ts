import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/580-prospect-st-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/580-prospect-st-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/580-prospect-st-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "580-prospect-st-easton",
  title: "580 Prospect St, Easton",
  description:
    "A newer colonial in Easton with a two-storey family room, an open kitchen, a home office and a big lot.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-05-29",
      source: { system: "hdphotohub", siteId: 1507808 },
    },
  ],

  address: "580 Prospect St, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Bernadette Rabel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A recent build in a new neighbourhood, staged bright: a two-storey family room open to the kitchen and dining area, a home office, and a primary suite. The aerials show the street and the open land around it.",
  ],

  images: [
    image("main", "01-front.jpg", "The new colonial"),
    image("main", "02-aerial.jpg", "The house and lot from above"),
    image("main", "03-family-room.jpg", "The two-storey family room"),
    image("main", "04-kitchen.jpg", "The kitchen and dining area"),
    image("main", "05-office.jpg", "The home office"),
    image("main", "06-dining.jpg", "The dining room"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-neighbourhood.jpg", "The neighbourhood from the air"),
    image("main", "10-rear.jpg", "The back of the house"),
  ],
};
