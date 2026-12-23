import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-coatesville-may-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-coatesville-may-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-coatesville-may-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-coatesville-may-2024",
  title: "A Freshly Renovated Home — Coatesville",
  description:
    "Real estate photography of a freshly renovated white home with a new kitchen and spa-style bath in Coatesville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-09",
      source: { system: "hdphotohub", siteId: 1443950 },
    },
  ],

  locality: "Coatesville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Coatesville home in May 2024.",
    "The photos show a crisp white exterior with a new driveway, bright rooms with wood-look floors, a gray-and-white kitchen with an island, a fireplace and a bath with a freestanding tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home on a corner lot with a green lawn"),
    image("main", "02-photo-02.jpg", "Home with a new paved driveway and attached garage"),
    image("main", "03-photo-03.jpg", "Bright empty room with wood-look flooring"),
    image("main", "04-photo-04.jpg", "Kitchen with gray cabinets, stainless appliances and an island"),
    image("main", "05-photo-05.jpg", "Living room with a fireplace and wood-look floors"),
    image("main", "06-photo-06.jpg", "White room with a window and ceiling light"),
    image("main", "07-photo-07.jpg", "Double vanity with black fixtures"),
    image("main", "08-photo-08.jpg", "Freestanding soaking tub beside a window"),
  ],
};
