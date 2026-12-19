import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1716-cambridge-st-unit-3-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1716-cambridge-st-unit-3-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1716-cambridge-st-unit-3-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1716-cambridge-st-unit-3-philadelphia",
  title: "1716 Cambridge St Unit 3, Philadelphia",
  description:
    "A new-construction condo in Philadelphia — an open kitchen and living area, two bedrooms, and a private balcony.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2196230 },
    },
  ],

  address: "1716 Cambridge St Unit 3, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A bright, modern unit in a new building: an open plan with a white kitchen and island, two bedrooms with their own baths, and a balcony over the street.",
  ],

  images: [
    image("main", "01-building.jpg", "The building on Cambridge Street"),
    image("main", "02-entrance.jpg", "The entrance"),
    image("main", "03-open-plan.jpg", "The open living and kitchen"),
    image("main", "04-kitchen.jpg", "The kitchen island"),
    image("main", "05-dining.jpg", "The dining area"),
    image("main", "06-bedroom.jpg", "A bedroom"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-shower.jpg", "The primary shower"),
    image("main", "09-balcony.jpg", "The balcony"),
  ],
};
