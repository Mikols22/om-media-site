import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/navy-kitchen-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/navy-kitchen-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/navy-kitchen-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "navy-kitchen-lambertville",
  title: "A Navy Kitchen — Lambertville",
  description:
    "A navy and white kitchen in Lambertville — open shelving, a big range and a breakfast bar.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-13",
      source: { system: "hdphotohub", siteId: 1526328 },
    },
  ],

  locality: "Lambertville, NJ",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "A small kitchen with a strong colour, photographed for the designer.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Navy Kitchen — Lambertville — photo 1"),
    image("main", "02-photo-02.jpg", "A Navy Kitchen — Lambertville — photo 2"),
    image("main", "03-photo-03.jpg", "A Navy Kitchen — Lambertville — photo 3"),
    image("main", "04-photo-04.jpg", "A Navy Kitchen — Lambertville — photo 4"),
    image("main", "05-photo-05.jpg", "A Navy Kitchen — Lambertville — photo 5"),
    image("main", "06-photo-06.jpg", "A Navy Kitchen — Lambertville — photo 6"),
  ],
};
