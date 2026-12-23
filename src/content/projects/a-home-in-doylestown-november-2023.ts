import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-november-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-november-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-november-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-november-2023",
  title: "A Brick Colonial in Autumn — Doylestown",
  description:
    "Real estate photography of a brick colonial with autumn gardens in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-03",
      source: { system: "hdphotohub", siteId: 1197127 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown home in November 2023.",
    "The photos show a brick colonial with fall mums, a formal dining room with a chandelier, a staircase with a wood rail, a bath with a vanity, a cozy bedroom, organized storage and the neighborhood's flag-lined entrance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with fall mums along the walk"),
    image("main", "02-photo-02.jpg", "Bathroom with a tub and red towel"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier and wood table"),
    image("main", "04-photo-04.jpg", "Entry with a staircase and chandelier"),
    image("main", "05-photo-05.jpg", "Bathroom with a makeup vanity"),
    image("main", "06-photo-06.jpg", "Bedroom with a blue chair and window"),
    image("main", "07-photo-07.jpg", "Storage room with shelving"),
    image("main", "08-photo-08.jpg", "Neighborhood entrance with an American flag and flowers"),
  ],
};
