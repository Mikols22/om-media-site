import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-chestnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-chestnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-chestnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-chestnut-st-philadelphia",
  title: "2101 Chestnut St, Philadelphia",
  description:
    "An apartment building on Chestnut Street in Center City — a renovated lobby, residents' lounge, fitness centre and updated apartments.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-26",
      source: { system: "hdphotohub", siteId: 708265 },
    },
  ],

  address: "2101 Chestnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Rachel Crowl-McGrath",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A leasing shoot for a large Center City rental building: the street front and entrance, the refreshed lobby and residents' spaces, and the apartments themselves, with views over the rooftops toward the skyline.",
  ],

  images: [
    image("main", "01-building.jpg", "The building at 21st and Chestnut"),
    image("main", "02-entrance.jpg", "The entrance"),
    image("main", "03-lobby.jpg", "The lobby"),
    image("main", "04-lounge.jpg", "The residents' lounge"),
    image("main", "05-fitness.jpg", "The fitness centre"),
    image("main", "06-apartment.jpg", "An apartment living area"),
    image("main", "07-bedroom.jpg", "An apartment bedroom"),
    image("main", "08-kitchen.jpg", "An apartment kitchen"),
    image("main", "09-view.jpg", "The view up Chestnut Street"),
    image("main", "10-street.jpg", "The café at street level"),
  ],
};
