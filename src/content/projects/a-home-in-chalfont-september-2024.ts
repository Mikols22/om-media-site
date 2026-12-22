import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-september-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-september-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-september-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-september-2024",
  title: "A Country Home in Rolling Woods — Chalfont",
  description:
    "Real estate photography of a white country home surrounded by rolling wooded land in Chalfont, PA, with sweeping drone views, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-12",
      source: { system: "hdphotohub", siteId: 1721869 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont home in September 2024.",
    "The photos show aerial views over rolling green woods and fields, the white home on its open lawn, a stone outdoor fireplace and the property at golden hour.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of rolling wooded countryside"),
    image("main", "02-photo-02.jpg", "Aerial view of the home among trees and open lawn"),
    image("main", "03-photo-03.jpg", "Aerial view of the property and neighboring fields"),
    image("main", "04-photo-04.jpg", "Aerial view of the white home and lawn at sunset"),
    image("main", "05-photo-05.jpg", "Aerial view of the home in a wide wooded landscape at dusk"),
    image("main", "06-photo-06.jpg", "Stone outdoor fireplace among evergreens"),
    image("main", "07-photo-07.jpg", "Rear of the house across a wide lawn"),
    image("main", "08-photo-08.jpg", "Side view of the home and lawn framed by trees"),
  ],
};
