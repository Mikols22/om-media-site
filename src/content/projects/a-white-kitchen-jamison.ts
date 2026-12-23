import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-white-kitchen-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-white-kitchen-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-white-kitchen-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbuzg503bk3mnplzo3ocel. */
export const project: Project = {
  slug: "a-white-kitchen-jamison",
  title: "A Bright Kitchen with Brass Accents — Jamison",
  description:
    "Interior photography of a bright white kitchen with brass pendants and an airy great room in Jamison, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-08",
      source: { system: "crm", projectId: "cmnnbuzg503bk3mnplzo3ocel" },
    },
  ],

  locality: "Jamison, PA",

  industries: ["interior-design"],
  services: ["Interior photography"],


  intro: [
    "OM Media photographed this Jamison home in May 2024.",
    "The photos show a white kitchen with yellow-and-brass pendants and a large island, a great room with a stone fireplace beneath an arched window, and calm, light-filled sitting and bedroom spaces.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with yellow brass pendants over a large island"),
    image("main", "02-photo-02.jpg", "Family room with a television, windows and lounge chairs"),
    image("main", "03-photo-03.jpg", "White cabinetry with glass-front uppers"),
    image("main", "04-photo-04.jpg", "Woven chairs beside a window"),
    image("main", "05-photo-05.jpg", "Great room with a fireplace beneath a tall arched window"),
    image("main", "06-photo-06.jpg", "Woven chair and wood side table beside a window"),
    image("main", "07-photo-07.jpg", "Counter stools at a white kitchen island"),
    image("main", "08-photo-08.jpg", "Sitting area with a chandelier and built-in shelves"),
    image("main", "09-photo-09.jpg", "Bedroom with a tufted bench and soft neutral bedding"),
    image("main", "10-photo-10.jpg", "Sitting room with a sculptural chandelier and a desk by the window"),
  ],
};
