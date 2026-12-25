import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-may-2023-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-may-2023-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-may-2023-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-may-2023-2",
  title: "A Victorian Home with Garden Terraces — Doylestown",
  description:
    "Photography of a green Victorian home with a wraparound porch, light-filled kitchen and garden terrace dining in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-22",
      source: { system: "hdphotohub", siteId: 951951 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in May 2023.",
    "The photos show a sage-green Victorian with a brick front walk, a bright kitchen with blue counter stools, a white bath with soft green walls, a garden terrace shaded by pink umbrellas and a sunny turret room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sage-green Victorian with wraparound porch and brick walk"),
    image("main", "02-photo-02.jpg", "Narrow hallway with wood floor"),
    image("main", "03-photo-03.jpg", "Kitchen with island, blue stools and staircase"),
    image("main", "04-photo-04.jpg", "Sitting room with window seat and shutters"),
    image("main", "05-photo-05.jpg", "Bathroom with white vanity and soft green walls"),
    image("main", "06-photo-06.jpg", "Lower level with exposed stone and mechanicals"),
    image("main", "07-photo-07.jpg", "Garden terrace with pink umbrellas and seating"),
    image("main", "08-photo-08.jpg", "Round turret room with windows on all sides"),
  ],
};
