import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pipersville-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pipersville-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pipersville-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pipersville-june-2022",
  title: "A Modern Farmhouse on Open Acreage — Pipersville",
  description:
    "Exterior and aerial photography of a white modern farmhouse with stone accents on open acreage in Pipersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-21",
      source: { system: "hdphotohub", siteId: 626746 },
    },
  ],

  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pipersville property in June 2022.",
    "The photos show a white farmhouse with a metal roof and stone base, its wide drive and grounds, and aerial views over the surrounding Bucks County countryside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White farmhouse with a metal roof and wide drive"),
    image("main", "02-photo-02.jpg", "Side of the home and its grounds"),
    image("main", "03-photo-03.jpg", "Gabled entry with stone accents"),
    image("main", "04-photo-04.jpg", "Lawn and a large shade tree on the property"),
    image("main", "05-photo-05.jpg", "Aerial view of the farmhouse and drive"),
    image("main", "06-photo-06.jpg", "Aerial view of the property among fields and woods"),
    image("main", "07-photo-07.jpg", "Overhead view of the house and lot"),
    image("main", "08-photo-08.jpg", "Front of the farmhouse with stone base and porch"),
  ],
};
