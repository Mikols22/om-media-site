import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-associated-design-studio";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-associated-design-studio/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-associated-design-studio.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-associated-design-studio",
  title: "Headshots — Associated Design Studio",
  description:
    "Bright, informal headshots for the team at Associated Design Studio.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-15",
      source: { system: "hdphotohub", siteId: 1730239 },
    },
    {
      id: "s1421504",
      label: "May 2024",
      date: "2024-05-16",
      source: { system: "hdphotohub", siteId: 1421504 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Associated Design Studio",
      role: "Client",
    },
  ],

  intro: [
    "A design studio wanted portraits with some warmth in them, so these lean light and relaxed — white backgrounds and natural expressions rather than the formal corporate look.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Headshots — Associated Design Studio — photo 1"),
    image("main", "02-photo-02.jpg", "Headshots — Associated Design Studio — photo 2"),
    image("main", "03-photo-03.jpg", "Headshots — Associated Design Studio — photo 3"),
    image("main", "04-photo-04.jpg", "Headshots — Associated Design Studio — photo 4"),
    image("main", "05-photo-05.jpg", "Headshots — Associated Design Studio — photo 5"),
    image("s1421504", "01-photo-01.jpg", "Headshots — Associated Design Studio — photo 1"),
    image("s1421504", "02-photo-02.jpg", "Headshots — Associated Design Studio — photo 2"),
    image("s1421504", "03-photo-03.jpg", "Headshots — Associated Design Studio — photo 3"),
    image("s1421504", "04-photo-04.jpg", "Headshots — Associated Design Studio — photo 4"),
    image("s1421504", "05-photo-05.jpg", "Headshots — Associated Design Studio — photo 5"),
  ],
};
