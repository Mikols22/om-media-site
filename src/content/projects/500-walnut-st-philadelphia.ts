import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/500-walnut-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/500-walnut-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/500-walnut-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "500-walnut-st-philadelphia",
  title: "500 Walnut St, Philadelphia",
  description:
    "Real estate photography of a residence at 500 Walnut St, a modern glass condominium tower on Independence Square in Philadelphia, PA, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-18",
      source: { system: "hdphotohub", siteId: 583294 },
    },
  ],

  address: "500 Walnut St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 500 Walnut St in May 2022.",
    "The photos show the building's landscaped entrance and glass facade, an open living space with floor-to-ceiling windows, a serene bedroom, a dining area on a red rug, a piano by the windows and a private terrace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Building entrance with stone cladding and plantings"),
    image("main", "02-photo-02.jpg", "Glass facade with balconies"),
    image("main", "03-photo-03.jpg", "Living and dining space with floor-to-ceiling windows"),
    image("main", "04-photo-04.jpg", "Bedroom with a tufted headboard and yellow accents"),
    image("main", "05-photo-05.jpg", "Hallway with white doors and a TV"),
    image("main", "06-photo-06.jpg", "Dining area with white chairs and a red rug"),
    image("main", "07-photo-07.jpg", "Living room with a grand piano and plants"),
    image("main", "08-photo-08.jpg", "Terrace with seating behind glass doors"),
  ],
};
