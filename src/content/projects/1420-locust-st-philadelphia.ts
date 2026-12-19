import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1420-locust-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1420-locust-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1420-locust-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1420-locust-st-philadelphia",
  title: "1420 Locust St, Philadelphia",
  description:
    "A condominium in Academy House on Locust Street — parquet floors, a granite kitchen, rooftop views and a building with gardens and a gym.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-07-30",
      source: { system: "hdphotohub", siteId: 334961 },
    },
  ],

  address: "1420 Locust St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An apartment high in one of Center City's best-known towers: parquet floors, a granite kitchen and views across the old rooftops, along with the building's planted courtyard, terraces and fitness centre.",
  ],

  images: [
    image("main", "01-tower.jpg", "The tower from below"),
    image("main", "02-street.jpg", "The building on Locust Street"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-bedroom.jpg", "The bedroom"),
    image("main", "07-view.jpg", "The view over the rooftops"),
    image("main", "08-courtyard.jpg", "The courtyard garden"),
    image("main", "09-fitness.jpg", "The fitness centre"),
    image("main", "10-terrace.jpg", "The landscaped terrace"),
  ],
};
