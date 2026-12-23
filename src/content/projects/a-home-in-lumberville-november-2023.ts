import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-lumberville-november-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-lumberville-november-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-lumberville-november-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-lumberville-november-2023",
  title: "A Red Cottage with a Glass Garden Room — Lumberville",
  description:
    "Real estate photography of a red cottage with a stone bar and glass garden room in Lumberville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-06",
      source: { system: "hdphotohub", siteId: 1205201 },
    },
  ],

  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lumberville home in November 2023.",
    "The photos show a red cottage set among autumn trees, a stone-walled bar with a live-edge counter, a glass garden room, a built-in wine rack, a cheerful teal-trimmed outbuilding and a hillside garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the property among autumn trees"),
    image("main", "02-photo-02.jpg", "Red cottage with white trim and fall shrubs"),
    image("main", "03-photo-03.jpg", "Stone-walled bar with a live-edge counter and neon sign"),
    image("main", "04-photo-04.jpg", "Glass garden room with black-framed doors"),
    image("main", "05-photo-05.jpg", "Built-in wooden wine rack"),
    image("main", "06-photo-06.jpg", "Red and teal outbuilding beside a stone wall"),
    image("main", "07-photo-07.jpg", "Bright room with a staircase and wood floors"),
    image("main", "08-photo-08.jpg", "Hillside garden with a stone wall in autumn"),
  ],
};
