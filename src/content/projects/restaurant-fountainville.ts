import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/restaurant-fountainville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/restaurant-fountainville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/restaurant-fountainville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "restaurant-fountainville",
  title: "A Lively Bar and Restaurant — Fountainville",
  description:
    "Hospitality photography of Casa Toro, a lively bar and restaurant on Swamp Road in the Fountainville area of Doylestown, PA, photographed by OM Media across two visits.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-07",
      source: { system: "hdphotohub", siteId: 1532920 },
    },
    {
      id: "s565205",
      label: "May 2022",
      date: "2022-05-05",
      source: { system: "hdphotohub", siteId: 565205 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "OM Media photographed this Swamp Road bar and restaurant in May 2022 and June 2024.",
    "The photos capture a packed, festive dining room, a colorful bar, Cinco de Mayo celebrations, margaritas, smiling regulars and the restaurant's patio out front.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Busy dining room with colorful papel picado banners"),
    image("main", "02-photo-02.jpg", "Colorful Cinco de Mayo photo backdrop"),
    image("main", "03-photo-03.jpg", "Bar with colorful lights and bottles"),
    image("main", "04-photo-04.jpg", "Hostess stand area with decor"),
    image("main", "05-photo-05.jpg", "Guests laughing at a table"),
    image("main", "06-photo-06.jpg", "Bartender serving guests"),
    image("main", "07-photo-07.jpg", "Cinco de Mayo decorated display"),
    image("main", "08-photo-08.jpg", "Server and guests at the bar"),
    image("s565205", "01-photo-01.jpg", "Restaurant exterior with a patio and signage"),
    image("s565205", "02-photo-02.jpg", "Margaritas lined up on the bar"),
    image("s565205", "03-photo-03.jpg", "Group of friends smiling at a table"),
    image("s565205", "04-photo-04.jpg", "Plants and decor near the bar"),
    image("s565205", "05-photo-05.jpg", "Tequila bottles displayed on the bar"),
    image("s565205", "06-photo-06.jpg", "Dining room full of guests under string lights"),
    image("s565205", "07-photo-07.jpg", "Woman holding a smiling child in the dining room"),
    image("s565205", "08-photo-08.jpg", "Restaurant sign with a Mexican flag on the patio"),
  ],
};
