import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/vela-restaurant-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/vela-restaurant-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/vela-restaurant-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "vela-restaurant-doylestown",
  title: "Vela",
  description:
    "Food and cocktail photography for Vela, a restaurant and bar in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-28",
      source: { system: "hdphotohub", siteId: 545062 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],

  credits: [
    {
      name: "Vela",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed Vela in June 2022.",
    "The photos show bright cocktails, a bartender garnishing a drink, a rooftop-view cocktail, plated pasta, steak and salad and the moody bar at night.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Row of colourful cocktails with fresh flowers"),
    image("main", "02-photo-02.jpg", "Cocktail beside a window with a city view"),
    image("main", "03-photo-03.jpg", "Bartender garnishing a cocktail at the bar"),
    image("main", "04-photo-04.jpg", "Dessert in a glass with a small bowl of nuts"),
    image("main", "05-photo-05.jpg", "Pasta in a blue bowl with cutlery"),
    image("main", "06-photo-06.jpg", "Steak with vegetables on a white plate"),
    image("main", "07-photo-07.jpg", "Fresh salad on a white plate"),
    image("main", "08-photo-08.jpg", "Bar with backlit shelves and pumpkins on the counter"),
  ],
};
