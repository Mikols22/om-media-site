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
    "A modern kitchen and living room in Princeton by MKP Interiors — walnut, marble and a wall of glass.",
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
    "Warm walnut and white marble under a skylit ceiling, with a soft modern living room beyond.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Modern Kitchen — Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "A Modern Kitchen — Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "A Modern Kitchen — Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "A Modern Kitchen — Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "A Modern Kitchen — Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "A Modern Kitchen — Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "A Modern Kitchen — Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "A Modern Kitchen — Princeton — photo 8"),
  ],
};
