import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jersey-city-october-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jersey-city-october-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jersey-city-october-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jersey-city-october-2024",
  title: "A Modern Townhome with a Private Patio — Jersey City",
  description:
    "Real estate photography of a modern multi-level townhome with a private paver patio in Jersey City, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-27",
      source: { system: "hdphotohub", siteId: 1789896 },
    },
  ],

  locality: "Jersey City, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jersey City townhome in October 2024.",
    "The photos show a contemporary façade, a tiled bath, rich wood floors, a kitchen with cherry cabinets, a skylit open living space and a private patio framed by trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern multi-story townhome façade with a garage and balconies"),
    image("main", "02-photo-02.jpg", "Bathroom with beige tile, a dark vanity and a tub"),
    image("main", "03-photo-03.jpg", "Empty room with dark wood floors and white walls"),
    image("main", "04-photo-04.jpg", "Kitchen with cherry cabinets, stainless appliances and a skylight"),
    image("main", "05-photo-05.jpg", "Hallway with dark wood floors and white doors"),
    image("main", "06-photo-06.jpg", "Private paver patio with a fence and shade trees"),
    image("main", "07-photo-07.jpg", "Garage space with tile flooring"),
    image("main", "08-photo-08.jpg", "Open kitchen and living area with skylights and wood floors"),
  ],
};
