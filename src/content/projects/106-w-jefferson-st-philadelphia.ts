import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/106-w-jefferson-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/106-w-jefferson-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/106-w-jefferson-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "106-w-jefferson-st-philadelphia",
  title: "106 W Jefferson St, Philadelphia",
  description:
    "A converted brick house in Philadelphia with an open kitchen, a garage, and a roof deck with a pergola and skyline views.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-04-24",
      source: { system: "hdphotohub", siteId: 2161540 },
    },
  ],

  address: "106 W Jefferson St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The roof deck and the skyline view are what this house sells, so the aerials and the pergola frames lead. Inside, the main floor is open with a white kitchen and red pendants, and the bedrooms are bright and new.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and roof deck from the air"),
    image("main", "02-roof-deck.jpg", "The roof deck and its pergola"),
    image("main", "03-skyline.jpg", "The skyline from above the house"),
    image("main", "04-entrance.jpg", "The entrance and its teal door"),
    image("main", "05-kitchen.jpg", "The open kitchen"),
    image("main", "06-living-room.jpg", "The living area"),
    image("main", "07-bedroom.jpg", "A bedroom"),
    image("main", "08-rooftop.jpg", "The rooftop pergola"),
    image("main", "09-front.jpg", "The brick front"),
    image("main", "10-neighbourhood.jpg", "The neighbourhood from above"),
  ],
};
