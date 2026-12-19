import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/mudroom-kitchen-yardley-color-crown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/mudroom-kitchen-yardley-color-crown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/mudroom-kitchen-yardley-color-crown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "mudroom-kitchen-yardley-color-crown",
  title: "A Blue Mudroom and Kitchen — Yardley",
  description:
    "A blue mudroom, a reading nook and a terracotta-floored kitchen in Yardley by Color & Crown Interior Design.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-10",
      source: { system: "hdphotohub", siteId: 2106165 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Color & Crown Interior Design",
      role: "Interior Designer",
    },
  ],

  intro: [
    "Small, well-made spaces: a deep-blue bench nook, peg rails and a breakfast corner on hexagonal terracotta.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "A Blue Mudroom and Kitchen — Yardley — photo 8"),
  ],
};
