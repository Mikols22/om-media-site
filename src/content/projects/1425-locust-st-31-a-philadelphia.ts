import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1425-locust-st-31-a-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1425-locust-st-31-a-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1425-locust-st-31-a-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1425-locust-st-31-a-philadelphia",
  title: "1425 Locust St-31 A, Philadelphia",
  description:
    "A high-floor condominium on Locust Street — rooms full of colour and art, a cherry kitchen and views across Center City to Liberty Place.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-11-02",
      source: { system: "hdphotohub", siteId: 175051 },
    },
  ],

  address: "1425 Locust St-31 A, Philadelphia, PA",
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
    "An apartment painted in bold colours and hung with big pop-art canvases, high above Center City: a living room with long windows, a cherry kitchen, and views across the old towers to Liberty Place.",
  ],

  images: [
    image("main", "01-building.jpg", "The building on Locust Street"),
    image("main", "02-lobby.jpg", "The lobby"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-view.jpg", "The view over the rooftops"),
    image("main", "05-dining.jpg", "The dining area"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "08-towers.jpg", "Liberty Place from the window"),
    image("main", "09-bath.jpg", "The bath"),
  ],
};
