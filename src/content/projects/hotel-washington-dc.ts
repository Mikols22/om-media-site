import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hotel-washington-dc";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hotel-washington-dc/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hotel-washington-dc.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hotel-washington-dc",
  title: "A Downtown Hotel Lobby and Restaurant — Washington, DC",
  description:
    "Hospitality photography of a downtown hotel in Washington, DC, showing its glass-walled restaurant, garden terrace dining and lounge, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-16",
      source: { system: "hdphotohub", siteId: 1004365 },
    },
  ],

  locality: "Washington, DC",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],


  intro: [
    "OM Media photographed this Washington hotel in June 2023.",
    "The photos capture a terrace framed by planters, a dining room behind floor-to-ceiling glass and polished, modern seating areas inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Hotel exterior with glass-walled restaurant and terrace"),
    image("main", "02-photo-02.jpg", "Covered terrace dining beside planters"),
    image("main", "03-photo-03.jpg", "Outdoor tables surrounded by greenery"),
    image("main", "04-photo-04.jpg", "Restaurant dining room with dark furniture and windows"),
    image("main", "05-photo-05.jpg", "Glass-walled dining space with city view"),
  ],
};
