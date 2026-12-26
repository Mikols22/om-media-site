import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-sellersville-march-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-sellersville-march-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-sellersville-march-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-sellersville-march-2023",
  title: "A Cozy Ranch with an Outdoor Lounge — Sellersville",
  description:
    "Real estate photography of a ranch home on a spacious lot in Sellersville, PA, with a granite kitchen, a fireplace wall and a covered outdoor lounge, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-13",
      source: { system: "hdphotohub", siteId: 886795 },
    },
  ],

  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Sellersville home in March 2023.",
    "The photos show a sage-green ranch with a long drive, a living room with a built-in fireplace wall, a kitchen with a granite island and a covered outdoor lounge beside the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sage-green ranch home with a long driveway in Sellersville"),
    image("main", "02-photo-02.jpg", "Driveway leading to the home and detached garage"),
    image("main", "03-photo-03.jpg", "Living room with leather recliners and a built-in fireplace wall"),
    image("main", "04-photo-04.jpg", "Kitchen with a granite island and dark cabinets"),
    image("main", "05-photo-05.jpg", "Bedroom with soft pink walls and a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and shower curtain"),
    image("main", "07-photo-07.jpg", "Back yard with a lawn, shed and white fence"),
    image("main", "08-photo-08.jpg", "Covered outdoor lounge with seating and a TV"),
  ],
};
