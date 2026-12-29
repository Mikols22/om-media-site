import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mobile-bar-perkasie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mobile-bar-perkasie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mobile-bar-perkasie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mobile-bar-perkasie",
  title: "A Mobile Bar — Perkasie",
  description:
    "Event photography of a vintage truck converted into a mobile bar at Bishop Estate Vineyard and Winery in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-23",
      source: { system: "hdphotohub", siteId: 534122 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["food-and-bev", "events"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "OM Media photographed this mobile bar at Bishop Estate Vineyard and Winery in April 2022.",
    "The photos show the weathered vintage truck, the winery sign, a lively patio crowd and the rustic barn-wood tasting room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Weathered vintage red truck converted into a mobile bar on the lawn"),
    image("main", "02-photo-02.jpg", "Bishop Estate Vineyard and Winery sign beside an Open flag"),
    image("main", "03-photo-03.jpg", "Guests gathered at tables on the winery patio"),
    image("main", "04-photo-04.jpg", "Barn-wood wall with sliding doors and a rustic chandelier"),
    image("main", "05-photo-05.jpg", "Dimly lit rustic bar interior"),
    image("main", "06-photo-06.jpg", "Guests chatting at a table with the patio and trucks behind them"),
  ],
};
