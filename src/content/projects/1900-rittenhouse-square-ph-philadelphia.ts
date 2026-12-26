import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1900-rittenhouse-square-ph-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1900-rittenhouse-square-ph-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1900-rittenhouse-square-ph-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1900-rittenhouse-square-ph-philadelphia",
  title: "1900 Rittenhouse Square PH, Philadelphia",
  description:
    "Real estate photography of the penthouse at 1900 Rittenhouse Square in Philadelphia, PA, with wood-panelled rooms, terraces and skyline views, listed by Alon Seltzer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-11",
      source: { system: "hdphotohub", siteId: 919264 },
    },
  ],

  address: "1900 Rittenhouse Square PH, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Rittenhouse Square penthouse in April 2023.",
    "The listing shows a dark wood-panelled library with a fireplace and chandelier, a hand-painted salon, a marble bath, a private terrace and sweeping views over the Philadelphia skyline.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Wood-panelled library with a fireplace and chandelier"),
    image("main", "02-photo-02.jpg", "Panelled room with herringbone floors and tall windows"),
    image("main", "03-photo-03.jpg", "Salon with hand-painted floral walls and a chandelier"),
    image("main", "04-photo-04.jpg", "Terrace with stone urns and city views"),
    image("main", "05-photo-05.jpg", "Marble bathroom with a soaking tub beneath windows"),
    image("main", "06-photo-06.jpg", "Hallway with wall sconces and wood doors"),
    image("main", "07-photo-07.jpg", "Philadelphia skyline seen from the penthouse"),
    image("main", "08-photo-08.jpg", "Rooftop terrace with a pergola frame and city views"),
  ],
};
