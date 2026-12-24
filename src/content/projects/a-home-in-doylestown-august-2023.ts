import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-august-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-august-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-august-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-august-2023",
  title: "A Charming Country Home with Gardens — Doylestown",
  description:
    "Photography of a charming country home with landscaped gardens, a sunlit dining room and a detached garage in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-10",
      source: { system: "hdphotohub", siteId: 1087446 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in August 2023.",
    "The photos show the home on a terraced lawn among trees, a detached two-car garage, a sunlit kitchen and dining area, a bedroom, a family room with a wood stove, a staircase and landscaped garden beds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home on a terraced lawn surrounded by trees"),
    image("main", "02-photo-02.jpg", "Detached two-car garage with wood doors"),
    image("main", "03-photo-03.jpg", "Sunlit kitchen and dining area with a round table"),
    image("main", "04-photo-04.jpg", "Bedroom with a desk and window"),
    image("main", "05-photo-05.jpg", "Family room with a wood stove and carpet"),
    image("main", "06-photo-06.jpg", "Rear of the home with a patio and garden"),
    image("main", "07-photo-07.jpg", "Staircase with white balusters and wood rail"),
    image("main", "08-photo-08.jpg", "Side of the home with landscaped beds and evergreens"),
  ],
};
