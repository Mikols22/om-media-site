import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-perkasie-august-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-perkasie-august-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-perkasie-august-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-perkasie-august-2023",
  title: "A Cape Cod Retreat with Tennis Court — Perkasie",
  description:
    "Photography of a Cape Cod-style home with a fireplace living room, a game room and a tennis court in Perkasie, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-09",
      source: { system: "hdphotohub", siteId: 1082883 },
    },
  ],

  locality: "Perkasie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Perkasie home in August 2023.",
    "The photos show a Cape Cod-style home with a three-car garage, a home office, a white kitchen with stainless appliances, a living room with a fireplace, a glass-enclosed shower, a tennis court and a lower-level game room with a pool table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Cape Cod-style home with dormers and a garage"),
    image("main", "02-photo-02.jpg", "Home office with a wood desk"),
    image("main", "03-photo-03.jpg", "White kitchen with a stainless refrigerator"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace and leather sofa"),
    image("main", "05-photo-05.jpg", "Bathroom with a glass shower and tub"),
    image("main", "06-photo-06.jpg", "Tennis court surrounded by trees"),
    image("main", "07-photo-07.jpg", "Game room with a pool table and televisions"),
    image("main", "08-photo-08.jpg", "Lower level with wall-mounted televisions"),
  ],
};
