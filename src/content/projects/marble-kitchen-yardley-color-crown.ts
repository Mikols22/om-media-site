import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/marble-kitchen-yardley-color-crown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/marble-kitchen-yardley-color-crown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/marble-kitchen-yardley-color-crown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "marble-kitchen-yardley-color-crown",
  title: "A Marble Kitchen — Yardley",
  description:
    "A white kitchen with beams and patterned marble in Yardley, designed by Color & Crown and built by Lesser Builder.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-18",
      source: { system: "hdphotohub", siteId: 2675100 },
    },
    {
      id: "s2116774",
      label: "April 2025",
      date: "2025-04-10",
      source: { system: "hdphotohub", siteId: 2116774 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Color & Crown Interior Design",
      role: "Interior Designer",
    },
    {
      name: "Lesser Builder",
      role: "Builder",
    },
  ],

  intro: [
    "A long island under timber beams, a pro range and a marble backsplash in a patterned cut.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Marble Kitchen — Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "A Marble Kitchen — Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "A Marble Kitchen — Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "A Marble Kitchen — Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "A Marble Kitchen — Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "A Marble Kitchen — Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "A Marble Kitchen — Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "A Marble Kitchen — Yardley — photo 8"),
    image("s2116774", "01-photo-01.jpg", "A Marble Kitchen — Yardley — photo 1"),
    image("s2116774", "02-photo-02.jpg", "A Marble Kitchen — Yardley — photo 2"),
    image("s2116774", "03-photo-03.jpg", "A Marble Kitchen — Yardley — photo 3"),
    image("s2116774", "04-photo-04.jpg", "A Marble Kitchen — Yardley — photo 4"),
    image("s2116774", "05-photo-05.jpg", "A Marble Kitchen — Yardley — photo 5"),
    image("s2116774", "06-photo-06.jpg", "A Marble Kitchen — Yardley — photo 6"),
    image("s2116774", "07-photo-07.jpg", "A Marble Kitchen — Yardley — photo 7"),
    image("s2116774", "08-photo-08.jpg", "A Marble Kitchen — Yardley — photo 8"),
  ],
};
