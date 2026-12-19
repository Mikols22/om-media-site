import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/809-n-taney-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/809-n-taney-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/809-n-taney-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "809-n-taney-st-philadelphia",
  title: "809 N Taney St, Philadelphia",
  description:
    "A new townhouse in Brewerytown, Philadelphia — an open main floor with a floating stair, a marble kitchen and a roof deck with skyline views.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-08-29",
      source: { system: "hdphotohub", siteId: 744698 },
    },
  ],

  address: "809 N Taney St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "New construction on a tree-lined block: an open living and kitchen floor wrapped around a steel-and-oak stair, three bedrooms, a marble primary bath, and a roof deck looking back at the city skyline.",
  ],

  images: [
    image("main", "01-living-room.jpg", "The living room"),
    image("main", "02-open-plan.jpg", "The open plan and stair"),
    image("main", "03-kitchen.jpg", "The kitchen and island"),
    image("main", "04-kitchen-stair.jpg", "The kitchen and floating stair"),
    image("main", "05-bedroom.jpg", "A bedroom"),
    image("main", "06-primary-bath.jpg", "The primary bath"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-roof-deck.jpg", "The roof deck and skyline"),
    image("main", "09-roof-view.jpg", "The view from the roof"),
    image("main", "10-street.jpg", "The house on its street"),
  ],
};
