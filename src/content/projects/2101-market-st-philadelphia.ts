import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-market-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-market-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-market-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-market-st-philadelphia",
  title: "2101 Market St, Philadelphia",
  description:
    "A corner condominium high above Market Street — a white kitchen with a waterfall island, floor-to-ceiling glass and a balcony over the skyline.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-01-19",
      source: { system: "hdphotohub", siteId: 454597 },
    },
  ],

  address: "2101 Market St, Philadelphia, PA",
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
    "A modern apartment in a new Center City tower: an open plan wrapped in glass, a long white kitchen, marble baths, and a balcony looking across the city at sunset.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "The kitchen and its long island"),
    image("main", "02-dining.jpg", "The dining area and skyline"),
    image("main", "03-open-plan.jpg", "The open plan"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-balcony-view.jpg", "The view from the balcony"),
    image("main", "06-balcony.jpg", "The balcony"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-bath.jpg", "A bath"),
    image("main", "10-entrance.jpg", "The building entrance"),
  ],
};
