import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-kitchen-princeton-mkp";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-kitchen-princeton-mkp/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-kitchen-princeton-mkp.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-kitchen-princeton-mkp",
  title: "A Modern Kitchen — Princeton",
  description:
    "Interior design photography of a modern kitchen and living room in Princeton, NJ, by MKP Interiors, featuring walnut, marble and a wall of glass, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-30",
      source: { system: "hdphotohub", siteId: 1516344 },
    },
  ],

  locality: "Princeton, NJ",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "MKP Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this Princeton home for MKP Interiors in May 2024.",
    "The photos show a white kitchen with a walnut island, a living room with a wall of glass and a modern fireplace, a wood-ceilinged stair, a marble bath and a double-vanity bath.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a walnut island and modern fireplace"),
    image("main", "02-photo-02.jpg", "Powder room with a round mirror and walnut vanity"),
    image("main", "03-photo-03.jpg", "Living room with a wall of windows and gray sofas"),
    image("main", "04-photo-04.jpg", "Living room with a modern fireplace and white sofas"),
    image("main", "05-photo-05.jpg", "Open staircase beneath a wood ceiling"),
    image("main", "06-photo-06.jpg", "Marble vanity with a round mirror"),
    image("main", "07-photo-07.jpg", "Bathroom with a glass shower and walnut vanity"),
    image("main", "08-photo-08.jpg", "Double vanity with two mirrors and wood cabinetry"),
  ],
};
