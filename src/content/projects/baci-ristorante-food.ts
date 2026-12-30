import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/baci-ristorante-food";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/baci-ristorante-food/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/baci-ristorante-food.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "baci-ristorante-food",
  title: "Baci Ristorante — The Menu",
  description:
    "Food and venue photography for Baci Ristorante in Doylestown, PA — salads, fried calamari, cocktails and the stone patio — photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-08",
      source: { system: "hdphotohub", siteId: 466372 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],

  credits: [
    {
      name: "Baci Ristorante",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed Baci Ristorante in February 2022. The photos show a fresh garden salad, golden fried calamari with dipping sauces, a cocktail at the bar and the restaurant's leafy stone patio and neon-lit interior.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Garden salad with tomatoes, feta and dressing on a white plate"),
    image("main", "02-photo-02.jpg", "Fried calamari strips with marinara, ranch and cocktail sauce"),
    image("main", "03-photo-03.jpg", "Iced cocktail on a dark wood bar"),
    image("main", "04-photo-04.jpg", "Bar interior with a neon sign and a stone wall"),
    image("main", "05-photo-05.jpg", "Restaurant entrance with flowers, a stone path and greenery"),
    image("main", "06-photo-06.jpg", "Covered stone patio with tables and flowering plants"),
  ],
};
