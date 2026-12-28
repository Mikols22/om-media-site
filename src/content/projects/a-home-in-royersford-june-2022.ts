import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-royersford-june-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-royersford-june-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-royersford-june-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-royersford-june-2022",
  title: "A Bright Townhome with Bay Windows — Royersford",
  description:
    "Interior and exterior photography of a townhome with bay windows and an open living area in Royersford, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-20",
      source: { system: "hdphotohub", siteId: 619973 },
    },
  ],

  locality: "Royersford, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Royersford townhome in June 2022.",
    "The photos show a tree-lined walk, calm bedrooms with wood furniture, a white bathroom, colourful wall art, an open living and dining room and a row of townhomes with bay windows and garages.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome walk with lawns and flowering shrubs"),
    image("main", "02-photo-02.jpg", "Bedroom with grey walls and wood furniture"),
    image("main", "03-photo-03.jpg", "Bedroom with a mirrored dresser and leather chair"),
    image("main", "04-photo-04.jpg", "Bathroom with a white tub and vanity"),
    image("main", "05-photo-05.jpg", "Framed colourful wall art"),
    image("main", "06-photo-06.jpg", "Open living and dining room with a ceiling fan"),
    image("main", "07-photo-07.jpg", "Townhomes with bay windows and garages"),
    image("main", "08-photo-08.jpg", "Living room with grey sofas and dining area beyond"),
  ],
};
