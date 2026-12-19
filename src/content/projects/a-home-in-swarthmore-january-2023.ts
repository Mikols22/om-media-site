import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-swarthmore-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-swarthmore-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-swarthmore-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-swarthmore-january-2023",
  title: "A Home in Swarthmore — January 2023",
  description:
    "A home in Swarthmore, photographed in January 2023.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-04",
      source: { system: "hdphotohub", siteId: 828310 },
    },
  ],

  locality: "Swarthmore, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Swarthmore: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Swarthmore — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Swarthmore — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Swarthmore — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Swarthmore — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Swarthmore — photo 5"),
  ],
};
