import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lansdale-april-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lansdale-april-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lansdale-april-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lansdale-april-2023",
  title: "A Welcoming Home with a Deck — Lansdale",
  description:
    "Real estate photography of a home with a rear deck in Lansdale, PA, featuring a cherry kitchen with granite counters and built-in shelving, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-04",
      source: { system: "hdphotohub", siteId: 917229 },
    },
  ],

  locality: "Lansdale, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lansdale home in April 2023.",
    "The photos show a landscaped front walk, a cozy living room, a cherry kitchen with stainless appliances, a soft blue bedroom and a deck overlooking the yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home with a landscaped front yard in Lansdale"),
    image("main", "02-photo-02.jpg", "Living room with a leather sofa and windows"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets, granite counters and stainless appliances"),
    image("main", "04-photo-04.jpg", "Laundry room with a washer, dryer and white cabinets"),
    image("main", "05-photo-05.jpg", "Bedroom with light blue walls and a dresser"),
    image("main", "06-photo-06.jpg", "Bathroom with a glass shower"),
    image("main", "07-photo-07.jpg", "Rear deck with a wood railing beside the house"),
    image("main", "08-photo-08.jpg", "Room with built-in wood shelving and carpet"),
  ],
};
