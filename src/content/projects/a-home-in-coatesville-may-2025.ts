import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-coatesville-may-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-coatesville-may-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-coatesville-may-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-coatesville-may-2025",
  title: "A Home in Coatesville — May 2025",
  description:
    "A home in Coatesville, photographed in May 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-19",
      source: { system: "hdphotohub", siteId: 2191655 },
    },
  ],

  locality: "Coatesville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Coatesville: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Coatesville — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Coatesville — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Coatesville — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Coatesville — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Coatesville — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Coatesville — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Coatesville — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Coatesville — photo 8"),
  ],
};
